export function buildDelete(table: string, whereSql: string) {
	return {
		sql: `DELETE FROM ${table} ${whereSql}`
	}
}