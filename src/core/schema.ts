import { ColumnMetadata } from "./types";

type Simplify<T> = { [K in keyof T]: T[K] } & {};

type ColumnToTS<T extends ColumnMetadata> =
	T["type"] extends infer U ?
	U extends "int" ? number :
	U extends "string" ? string :
	U extends "boolean" ? boolean :
	never : never

export type InferSelect<T extends Record<string, ColumnMetadata>> = {
	[K in keyof T as T[K]["unique"] extends true ? K : never]: ColumnToTS<T[K]>
}

export type InferInsert<T extends Record<string, ColumnMetadata>> = {
	[K in keyof T as T[K]["autoIncrement"] extends true ? never : K]: T[K]["nullable"] extends true ? ColumnToTS<T[K]> | null : ColumnToTS<T[K]>
}

export type InferType<T extends Record<string, ColumnMetadata>> = Simplify<{
	[K in keyof T]: T[K]["nullable"] extends true ? ColumnToTS<T[K]> | null : ColumnToTS<T[K]>
}>