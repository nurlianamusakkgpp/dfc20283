import { SqlExecutionResult, SqlRow, SqlTable } from '../types/game';

export function cloneDatabase(db: Record<string, SqlTable>): Record<string, SqlTable> {
  return JSON.parse(JSON.stringify(db)) as Record<string, SqlTable>;
}

function stripTrailingSemicolon(sql: string): string {
  return sql.trim().replace(/;+\s*$/, '').trim();
}

function parseValueLiteral(raw: string): string | number | null {
  const trimmed = raw.trim();
  if (trimmed.toUpperCase() === 'NULL') return null;
  if (
    (trimmed.startsWith("'") && trimmed.endsWith("'")) ||
    (trimmed.startsWith('"') && trimmed.endsWith('"'))
  ) {
    return trimmed.slice(1, -1);
  }
  const num = Number(trimmed);
  if (!Number.isNaN(num) && trimmed !== '') {
    return num;
  }
  return trimmed;
}

function splitTopLevelCommas(input: string): string[] {
  const parts: string[] = [];
  let current = '';
  let inQuotes = false;
  let quoteChar = '';
  let parenDepth = 0;

  for (let i = 0; i < input.length; i++) {
    const ch = input[i];
    if ((ch === "'" || ch === '"') && input[i - 1] !== '\\') {
      if (!inQuotes) {
        inQuotes = true;
        quoteChar = ch;
      } else if (quoteChar === ch) {
        inQuotes = false;
      }
      current += ch;
      continue;
    }
    if (!inQuotes) {
      if (ch === '(') parenDepth++;
      else if (ch === ')') parenDepth = Math.max(0, parenDepth - 1);
      else if (ch === ',' && parenDepth === 0) {
        parts.push(current.trim());
        current = '';
        continue;
      }
    }
    current += ch;
  }
  if (current.trim()) {
    parts.push(current.trim());
  }
  return parts;
}

function resolveFieldValue(row: SqlRow, fieldExpr: string): string | number | null {
  const cleaned = fieldExpr.trim();
  if (cleaned in row) return row[cleaned];
  const lower = cleaned.toLowerCase();
  for (const key of Object.keys(row)) {
    if (key.toLowerCase() === lower) return row[key];
  }
  // Support table.column syntax
  if (cleaned.includes('.')) {
    const dotLower = lower;
    for (const key of Object.keys(row)) {
      if (key.toLowerCase() === dotLower || key.toLowerCase().endsWith('.' + dotLower.split('.').pop())) {
        return row[key];
      }
    }
  }
  return undefined as unknown as null;
}

function evaluateCondition(row: SqlRow, condition: string): boolean {
  const trimmed = condition.trim();
  if (!trimmed) return true;

  // Handle OR (outside quotes)
  const orParts = splitLogicalOperator(trimmed, 'OR');
  if (orParts.length > 1) {
    return orParts.some((part) => evaluateCondition(row, part));
  }

  // Handle AND (outside quotes)
  const andParts = splitLogicalOperator(trimmed, 'AND');
  if (andParts.length > 1) {
    return andParts.every((part) => evaluateCondition(row, part));
  }

  // LIKE operator
  const likeMatch = trimmed.match(/^([a-zA-Z0-9_.]+)\s+LIKE\s+('[^']*'|"[^"]*")$/i);
  if (likeMatch) {
    const val = resolveFieldValue(row, likeMatch[1]);
    const pattern = likeMatch[2].slice(1, -1);
    const regexStr = '^' + pattern.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/%/g, '.*').replace(/_/g, '.') + '$';
    return new RegExp(regexStr, 'i').test(String(val ?? ''));
  }

  // Comparison operators
  const compMatch = trimmed.match(/^([a-zA-Z0-9_.]+)\s*(>=|<=|<>|!=|=|>|<)\s*(.+)$/);
  if (!compMatch) return false;

  const [, leftExpr, op, rightRaw] = compMatch;
  const leftVal = resolveFieldValue(row, leftExpr);
  const rightVal = parseValueLiteral(rightRaw);

  if (leftVal === undefined || leftVal === null) return false;

  const leftNum = typeof leftVal === 'number' ? leftVal : Number(leftVal);
  const rightNum = typeof rightVal === 'number' ? rightVal : Number(rightVal);
  const bothNumeric = !Number.isNaN(leftNum) && !Number.isNaN(rightNum) && rightVal !== '';

  switch (op) {
    case '=':
      return bothNumeric
        ? leftNum === rightNum
        : String(leftVal).toLowerCase() === String(rightVal).toLowerCase();
    case '!=':
    case '<>':
      return bothNumeric
        ? leftNum !== rightNum
        : String(leftVal).toLowerCase() !== String(rightVal).toLowerCase();
    case '>':
      return bothNumeric ? leftNum > rightNum : String(leftVal) > String(rightVal);
    case '<':
      return bothNumeric ? leftNum < rightNum : String(leftVal) < String(rightVal);
    case '>=':
      return bothNumeric ? leftNum >= rightNum : String(leftVal) >= String(rightVal);
    case '<=':
      return bothNumeric ? leftNum <= rightNum : String(leftVal) <= String(rightVal);
    default:
      return false;
  }
}

function splitLogicalOperator(expr: string, operator: 'AND' | 'OR'): string[] {
  const parts: string[] = [];
  let inQuotes = false;
  let quoteChar = '';
  let lastIndex = 0;

  const regex = new RegExp(`\\s+${operator}\\s+`, 'gi');
  for (let i = 0; i < expr.length; i++) {
    const ch = expr[i];
    if ((ch === "'" || ch === '"') && expr[i - 1] !== '\\') {
      if (!inQuotes) {
        inQuotes = true;
        quoteChar = ch;
      } else if (quoteChar === ch) {
        inQuotes = false;
      }
    }
  }

  // Safe scan tracking quotes
  inQuotes = false;
  quoteChar = '';
  let i = 0;
  while (i < expr.length) {
    const ch = expr[i];
    if ((ch === "'" || ch === '"') && expr[i - 1] !== '\\') {
      if (!inQuotes) {
        inQuotes = true;
        quoteChar = ch;
      } else if (quoteChar === ch) {
        inQuotes = false;
      }
      i++;
      continue;
    }
    if (!inQuotes) {
      regex.lastIndex = i;
      const slice = expr.slice(i);
      const m = slice.match(new RegExp(`^\\s+${operator}\\s+`, 'i'));
      if (m) {
        parts.push(expr.slice(lastIndex, i).trim());
        i += m[0].length;
        lastIndex = i;
        continue;
      }
    }
    i++;
  }
  parts.push(expr.slice(lastIndex).trim());
  return parts.filter(Boolean);
}

function findTable(db: Record<string, SqlTable>, name: string): SqlTable | undefined {
  const target = name.trim().toLowerCase();
  const key = Object.keys(db).find((k) => k.toLowerCase() === target);
  return key ? db[key] : undefined;
}

export function executeSql(rawSql: string, db: Record<string, SqlTable>): SqlExecutionResult {
  const sql = stripTrailingSemicolon(rawSql);
  if (!sql) {
    return { success: false, columns: [], rows: [], message: 'Enter an SQL statement to execute.' };
  }

  const upper = sql.toUpperCase();

  if (upper.startsWith('SELECT')) {
    return executeSelect(sql, db);
  }
  if (upper.startsWith('INSERT')) {
    return executeInsert(sql, db);
  }
  if (upper.startsWith('UPDATE')) {
    return executeUpdate(sql, db);
  }
  if (upper.startsWith('DELETE')) {
    return executeDelete(sql, db);
  }
  if (upper.startsWith('CREATE TABLE')) {
    return executeCreateTable(sql, db);
  }
  if (upper.startsWith('ALTER TABLE')) {
    return executeAlterTable(sql, db);
  }

  return {
    success: false,
    columns: [],
    rows: [],
    message: 'Unsupported SQL command. Use SELECT, INSERT, UPDATE, DELETE, CREATE TABLE, or ALTER TABLE.',
  };
}

function executeSelect(sql: string, db: Record<string, SqlTable>): SqlExecutionResult {
  const selectRegex =
    /^SELECT\s+(DISTINCT\s+)?(.+?)\s+FROM\s+([a-zA-Z0-9_]+)(?:\s+([a-zA-Z0-9_]+))?(?:\s+(?:INNER\s+)?JOIN\s+([a-zA-Z0-9_]+)(?:\s+([a-zA-Z0-9_]+))?\s+ON\s+([a-zA-Z0-9_.]+)\s*=\s*([a-zA-Z0-9_.]+))?(?:\s+WHERE\s+(.+?))?(?:\s+GROUP\s+BY\s+(.+?))?(?:\s+ORDER\s+BY\s+(.+?))?(?:\s+LIMIT\s+(\d+))?$/i;

  const match = sql.replace(/\s+/g, ' ').trim().match(selectRegex);
  if (!match) {
    return {
      success: false,
      columns: [],
      rows: [],
      message: 'Syntax error in SELECT statement. Check FROM, JOIN, WHERE, GROUP BY, or ORDER BY clauses.',
    };
  }

  const [, distinctFlag, selectListRaw, baseTableName, baseAlias, joinTableName, joinAlias, joinLeft, joinRight, whereClause, groupByClause, orderByClause, limitRaw] = match;

  const baseTable = findTable(db, baseTableName);
  if (!baseTable) {
    return { success: false, columns: [], rows: [], message: `Table "${baseTableName}" does not exist.` };
  }

  const basePrefix = (baseAlias || baseTable.name).toLowerCase();
  let workingRows: SqlRow[] = baseTable.rows.map((r) => {
    const prefixed: SqlRow = {};
    for (const [k, v] of Object.entries(r)) {
      prefixed[k] = v;
      prefixed[`${baseTable.name.toLowerCase()}.${k}`] = v;
      prefixed[`${basePrefix}.${k}`] = v;
    }
    return prefixed;
  });

  let availableCols = baseTable.columns.map((c) => c.name);

  if (joinTableName) {
    const joinTable = findTable(db, joinTableName);
    if (!joinTable) {
      return { success: false, columns: [], rows: [], message: `Joined table "${joinTableName}" does not exist.` };
    }
    const joinPrefix = (joinAlias || joinTable.name).toLowerCase();
    const joinedRows: SqlRow[] = [];

    for (const leftRow of workingRows) {
      for (const rightRow of joinTable.rows) {
        const rightPrefixed: SqlRow = {};
        for (const [k, v] of Object.entries(rightRow)) {
          rightPrefixed[`${joinTable.name.toLowerCase()}.${k}`] = v;
          rightPrefixed[`${joinPrefix}.${k}`] = v;
          if (!(k in leftRow)) {
            rightPrefixed[k] = v;
          }
        }
        const combined: SqlRow = { ...leftRow, ...rightPrefixed };
        const lVal = resolveFieldValue(combined, joinLeft);
        const rVal = resolveFieldValue(combined, joinRight);
        if (lVal !== undefined && rVal !== undefined && String(lVal).toLowerCase() === String(rVal).toLowerCase()) {
          joinedRows.push(combined);
        }
      }
    }
    workingRows = joinedRows;
    for (const col of joinTable.columns) {
      if (!availableCols.includes(col.name)) {
        availableCols.push(col.name);
      }
    }
  }

  if (whereClause) {
    workingRows = workingRows.filter((row) => evaluateCondition(row, whereClause));
  }

  const selectItems = splitTopLevelCommas(selectListRaw);
  const hasAggregate = selectItems.some((item) => /\b(COUNT|SUM|AVG|MIN|MAX)\s*\(/i.test(item));

  let outputColumns: string[] = [];
  let outputRows: SqlRow[] = [];

  if (groupByClause || hasAggregate) {
    const groupCols = groupByClause ? splitTopLevelCommas(groupByClause) : [];
    const groups = new Map<string, SqlRow[]>();

    if (groupCols.length === 0) {
      groups.set('__all__', workingRows);
    } else {
      for (const row of workingRows) {
        const key = groupCols.map((gc) => String(resolveFieldValue(row, gc) ?? '')).join('||');
        const bucket = groups.get(key) || [];
        bucket.push(row);
        groups.set(key, bucket);
      }
    }

    for (const bucket of groups.values()) {
      const outRow: SqlRow = {};
      for (const item of selectItems) {
        const aliasMatch = item.match(/^(.+?)\s+AS\s+([a-zA-Z0-9_]+)$/i);
        const expr = aliasMatch ? aliasMatch[1].trim() : item.trim();
        const label = aliasMatch ? aliasMatch[2].trim() : expr;

        const aggMatch = expr.match(/^(COUNT|SUM|AVG|MIN|MAX)\s*\(\s*([a-zA-Z0-9_.*]+)\s*\)$/i);
        if (aggMatch) {
          const fn = aggMatch[1].toUpperCase();
          const arg = aggMatch[2];
          if (fn === 'COUNT') {
            outRow[label] = arg === '*' ? bucket.length : bucket.filter((r) => resolveFieldValue(r, arg) != null).length;
          } else {
            const nums = bucket
              .map((r) => Number(resolveFieldValue(r, arg)))
              .filter((n) => !Number.isNaN(n));
            if (nums.length === 0) {
              outRow[label] = 0;
            } else if (fn === 'SUM') {
              outRow[label] = Number(nums.reduce((a, b) => a + b, 0).toFixed(2));
            } else if (fn === 'AVG') {
              outRow[label] = Number((nums.reduce((a, b) => a + b, 0) / nums.length).toFixed(2));
            } else if (fn === 'MIN') {
              outRow[label] = Math.min(...nums);
            } else if (fn === 'MAX') {
              outRow[label] = Math.max(...nums);
            }
          }
        } else {
          const sample = bucket[0];
          const cleanName = expr.includes('.') ? expr.split('.').pop()! : expr;
          outRow[aliasMatch ? label : cleanName] = sample ? resolveFieldValue(sample, expr) : null;
        }
      }
      outputRows.push(outRow);
    }
    outputColumns = selectItems.map((item) => {
      const aliasMatch = item.match(/^(.+?)\s+AS\s+([a-zA-Z0-9_]+)$/i);
      if (aliasMatch) return aliasMatch[2].trim();
      if (/^(COUNT|SUM|AVG|MIN|MAX)\s*\(/i.test(item.trim())) return item.trim();
      return item.includes('.') ? item.split('.').pop()!.trim() : item.trim();
    });
  } else {
    if (selectItems.length === 1 && selectItems[0] === '*') {
      outputColumns = availableCols;
      outputRows = workingRows.map((r) => {
        const clean: SqlRow = {};
        for (const col of availableCols) {
          clean[col] = resolveFieldValue(r, col) ?? null;
        }
        return clean;
      });
    } else {
      outputColumns = selectItems.map((item) => {
        const aliasMatch = item.match(/^(.+?)\s+AS\s+([a-zA-Z0-9_]+)$/i);
        if (aliasMatch) return aliasMatch[2].trim();
        return item.includes('.') ? item.split('.').pop()!.trim() : item.trim();
      });

      for (const item of selectItems) {
        const expr = item.replace(/\s+AS\s+[a-zA-Z0-9_]+$/i, '').trim();
        const colTarget = expr.includes('.') ? expr.split('.').pop()!.toLowerCase() : expr.toLowerCase();
        const exists = availableCols.some((c) => c.toLowerCase() === colTarget);
        if (!exists) {
          return {
            success: false,
            columns: [],
            rows: [],
            message: `Unknown column "${expr}" in field list.`,
          };
        }
      }

      outputRows = workingRows.map((r) => {
        const clean: SqlRow = {};
        selectItems.forEach((item, idx) => {
          const expr = item.replace(/\s+AS\s+[a-zA-Z0-9_]+$/i, '').trim();
          clean[outputColumns[idx]] = resolveFieldValue(r, expr) ?? null;
        });
        return clean;
      });
    }
  }

  if (distinctFlag) {
    const seen = new Set<string>();
    outputRows = outputRows.filter((row) => {
      const sig = JSON.stringify(row);
      if (seen.has(sig)) return false;
      seen.add(sig);
      return true;
    });
  }

  if (orderByClause) {
    const orderParts = splitTopLevelCommas(orderByClause);
    outputRows.sort((a, b) => {
      for (const part of orderParts) {
        const [colRaw, dirRaw] = part.trim().split(/\s+/);
        const dir = dirRaw?.toUpperCase() === 'DESC' ? -1 : 1;
        const colName = colRaw.includes('.') ? colRaw.split('.').pop()! : colRaw;
        const av = resolveFieldValue(a, colName);
        const bv = resolveFieldValue(b, colName);
        if (av === bv) continue;
        if (typeof av === 'number' && typeof bv === 'number') {
          return (av - bv) * dir;
        }
        return String(av ?? '').localeCompare(String(bv ?? '')) * dir;
      }
      return 0;
    });
  }

  if (limitRaw) {
    outputRows = outputRows.slice(0, Number(limitRaw));
  }

  return {
    success: true,
    columns: outputColumns,
    rows: outputRows,
    message: `Query executed successfully. ${outputRows.length} row${outputRows.length === 1 ? '' : 's'} returned.`,
  };
}

function executeInsert(sql: string, db: Record<string, SqlTable>): SqlExecutionResult {
  const match = sql.match(
    /^INSERT\s+INTO\s+([a-zA-Z0-9_]+)\s*(?:\(([^)]+)\))?\s*VALUES\s*\(([^)]+)\)$/i
  );
  if (!match) {
    return {
      success: false,
      columns: [],
      rows: [],
      message: 'Syntax error in INSERT INTO. Use: INSERT INTO table (col1, col2) VALUES (val1, val2).',
    };
  }

  const [, tableName, colsRaw, valsRaw] = match;
  const table = findTable(db, tableName);
  if (!table) {
    return { success: false, columns: [], rows: [], message: `Table "${tableName}" does not exist.` };
  }

  const cols = colsRaw ? splitTopLevelCommas(colsRaw) : table.columns.map((c) => c.name);
  const vals = splitTopLevelCommas(valsRaw).map(parseValueLiteral);

  if (cols.length !== vals.length) {
    return {
      success: false,
      columns: [],
      rows: [],
      message: `Column count (${cols.length}) does not match value count (${vals.length}).`,
    };
  }

  const newRow: SqlRow = {};
  for (const col of table.columns) {
    newRow[col.name] = null;
  }
  cols.forEach((col, i) => {
    const actualCol = table.columns.find((c) => c.name.toLowerCase() === col.toLowerCase());
    if (actualCol) {
      newRow[actualCol.name] = vals[i];
    }
  });

  // Check duplicate PK
  if (table.primaryKey.length > 0) {
    const pkMatch = table.rows.some((r) =>
      table.primaryKey.every((pk) => String(r[pk]).toLowerCase() === String(newRow[pk]).toLowerCase())
    );
    if (pkMatch) {
      return {
        success: false,
        columns: [],
        rows: [],
        message: `Primary key violation: duplicate value for ${table.primaryKey.join(', ')}.`,
      };
    }
  }

  table.rows.push(newRow);
  return {
    success: true,
    columns: table.columns.map((c) => c.name),
    rows: [newRow],
    affectedRows: 1,
    message: `1 row inserted into ${table.name}.`,
  };
}

function executeUpdate(sql: string, db: Record<string, SqlTable>): SqlExecutionResult {
  const match = sql.match(/^UPDATE\s+([a-zA-Z0-9_]+)\s+SET\s+(.+?)(?:\s+WHERE\s+(.+))?$/i);
  if (!match) {
    return {
      success: false,
      columns: [],
      rows: [],
      message: 'Syntax error in UPDATE. Use: UPDATE table SET col = val WHERE condition.',
    };
  }

  const [, tableName, setRaw, whereClause] = match;
  const table = findTable(db, tableName);
  if (!table) {
    return { success: false, columns: [], rows: [], message: `Table "${tableName}" does not exist.` };
  }

  const assignments = splitTopLevelCommas(setRaw).map((pair) => {
    const eqIdx = pair.indexOf('=');
    if (eqIdx === -1) return null;
    return {
      col: pair.slice(0, eqIdx).trim(),
      val: parseValueLiteral(pair.slice(eqIdx + 1)),
    };
  });

  if (assignments.some((a) => !a)) {
    return { success: false, columns: [], rows: [], message: 'Invalid SET clause in UPDATE.' };
  }

  let affected = 0;
  const updatedRows: SqlRow[] = [];
  for (const row of table.rows) {
    if (!whereClause || evaluateCondition(row, whereClause)) {
      for (const assign of assignments) {
        if (!assign) continue;
        const actualCol = table.columns.find((c) => c.name.toLowerCase() === assign.col.toLowerCase());
        if (!actualCol) {
          return { success: false, columns: [], rows: [], message: `Column "${assign.col}" not found.` };
        }
        row[actualCol.name] = assign.val;
      }
      affected++;
      updatedRows.push({ ...row });
    }
  }

  return {
    success: true,
    columns: table.columns.map((c) => c.name),
    rows: updatedRows,
    affectedRows: affected,
    message: `${affected} row${affected === 1 ? '' : 's'} updated in ${table.name}.`,
  };
}

function executeDelete(sql: string, db: Record<string, SqlTable>): SqlExecutionResult {
  const match = sql.match(/^DELETE\s+FROM\s+([a-zA-Z0-9_]+)(?:\s+WHERE\s+(.+))?$/i);
  if (!match) {
    return {
      success: false,
      columns: [],
      rows: [],
      message: 'Syntax error in DELETE. Use: DELETE FROM table WHERE condition.',
    };
  }

  const [, tableName, whereClause] = match;
  const table = findTable(db, tableName);
  if (!table) {
    return { success: false, columns: [], rows: [], message: `Table "${tableName}" does not exist.` };
  }

  const before = table.rows.length;
  table.rows = whereClause ? table.rows.filter((row) => !evaluateCondition(row, whereClause)) : [];
  const affected = before - table.rows.length;

  return {
    success: true,
    columns: table.columns.map((c) => c.name),
    rows: table.rows,
    affectedRows: affected,
    message: `${affected} row${affected === 1 ? '' : 's'} deleted from ${table.name}.`,
  };
}

function executeCreateTable(sql: string, db: Record<string, SqlTable>): SqlExecutionResult {
  const match = sql.match(/^CREATE\s+TABLE\s+([a-zA-Z0-9_]+)\s*\(([\s\S]+)\)$/i);
  if (!match) {
    return {
      success: false,
      columns: [],
      rows: [],
      message: 'Syntax error in CREATE TABLE. Use: CREATE TABLE TableName (col1 TYPE PRIMARY KEY, ...).',
    };
  }

  const [, tableName, body] = match;
  if (findTable(db, tableName)) {
    return { success: false, columns: [], rows: [], message: `Table "${tableName}" already exists.` };
  }

  const defs = splitTopLevelCommas(body);
  const columns: { name: string; type: string }[] = [];
  const primaryKey: string[] = [];
  const foreignKeys: { column: string; referencesTable: string; referencesColumn: string }[] = [];

  for (const def of defs) {
    const pkConstraint = def.match(/^(?:CONSTRAINT\s+\w+\s+)?PRIMARY\s+KEY\s*\(([^)]+)\)$/i);
    if (pkConstraint) {
      pkConstraint[1].split(',').forEach((k) => primaryKey.push(k.trim()));
      continue;
    }

    const fkConstraint = def.match(
      /^(?:CONSTRAINT\s+\w+\s+)?FOREIGN\s+KEY\s*\(([^)]+)\)\s+REFERENCES\s+([a-zA-Z0-9_]+)\s*\(([^)]+)\)$/i
    );
    if (fkConstraint) {
      foreignKeys.push({
        column: fkConstraint[1].trim(),
        referencesTable: fkConstraint[2].trim(),
        referencesColumn: fkConstraint[3].trim(),
      });
      continue;
    }

    const colMatch = def.match(/^([a-zA-Z0-9_]+)\s+([a-zA-Z0-9_]+(?:\([^)]+\))?)(.*)$/i);
    if (!colMatch) {
      return { success: false, columns: [], rows: [], message: `Invalid column definition: "${def}".` };
    }
    const [, colName, colType, rest] = colMatch;
    columns.push({ name: colName, type: colType.toUpperCase() });
    if (/PRIMARY\s+KEY/i.test(rest)) {
      primaryKey.push(colName);
    }
  }

  const newTable: SqlTable = {
    name: tableName.toUpperCase(),
    columns,
    primaryKey,
    foreignKeys,
    rows: [],
  };
  db[newTable.name] = newTable;

  return {
    success: true,
    columns: ['Column', 'DataType', 'Constraint'],
    rows: columns.map((c) => ({
      Column: c.name,
      DataType: c.type,
      Constraint: primaryKey.includes(c.name)
        ? 'PRIMARY KEY'
        : foreignKeys.find((fk) => fk.column.toLowerCase() === c.name.toLowerCase())
          ? `FOREIGN KEY -> ${foreignKeys.find((fk) => fk.column.toLowerCase() === c.name.toLowerCase())!.referencesTable}`
          : '-',
    })),
    createdTable: newTable,
    message: `Table "${newTable.name}" created with ${columns.length} columns.`,
  };
}

function executeAlterTable(sql: string, db: Record<string, SqlTable>): SqlExecutionResult {
  const addFkMatch = sql.match(
    /^ALTER\s+TABLE\s+([a-zA-Z0-9_]+)\s+ADD\s+(?:CONSTRAINT\s+\w+\s+)?FOREIGN\s+KEY\s*\(([^)]+)\)\s+REFERENCES\s+([a-zA-Z0-9_]+)\s*\(([^)]+)\)/i
  );
  if (addFkMatch) {
    const [, tableName, colName, refTable, refCol] = addFkMatch;
    const table = findTable(db, tableName);
    if (!table) {
      return { success: false, columns: [], rows: [], message: `Table "${tableName}" does not exist.` };
    }
    table.foreignKeys = table.foreignKeys || [];
    table.foreignKeys.push({
      column: colName.trim(),
      referencesTable: refTable.trim().toUpperCase(),
      referencesColumn: refCol.trim(),
    });
    return {
      success: true,
      columns: ['Table', 'ForeignKey', 'References'],
      rows: [{ Table: table.name, ForeignKey: colName.trim(), References: `${refTable.toUpperCase()}(${refCol.trim()})` }],
      message: `Foreign key constraint added on ${table.name}(${colName.trim()}).`,
    };
  }

  const addColMatch = sql.match(/^ALTER\s+TABLE\s+([a-zA-Z0-9_]+)\s+ADD\s+(?:COLUMN\s+)?([a-zA-Z0-9_]+)\s+([a-zA-Z0-9_]+(?:\([^)]+\))?)/i);
  if (addColMatch && !/^(FOREIGN|PRIMARY|CONSTRAINT|UNIQUE|CHECK)$/i.test(addColMatch[2])) {
    const [, tableName, colName, colType] = addColMatch;
    const table = findTable(db, tableName);
    if (!table) {
      return { success: false, columns: [], rows: [], message: `Table "${tableName}" does not exist.` };
    }
    table.columns.push({ name: colName, type: colType.toUpperCase() });
    table.rows.forEach((r) => {
      r[colName] = null;
    });
    return {
      success: true,
      columns: ['Column', 'DataType'],
      rows: table.columns.map((c) => ({ Column: c.name, DataType: c.type })),
      message: `Added column "${colName}" (${colType.toUpperCase()}) to ${table.name}.`,
    };
  }

  return {
    success: false,
    columns: [],
    rows: [],
    message: 'Syntax error in ALTER TABLE. Use ADD column TYPE or ADD FOREIGN KEY (...) REFERENCES (...).',
  };
}
