import { int, string } from "../core/column";
import { defineModel } from "../core/model";

export const User = defineModel({
	table: "users",
	columns: {
		id: int().primary().autoIncrement(),
		name: string(),
		email: string().unique().nullable()
	}
})