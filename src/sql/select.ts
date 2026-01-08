export function buildSelect(table: string, whereSql: string) {
	return {
		sql: `SELECT * FROM ${table} ${whereSql}`
	}
}