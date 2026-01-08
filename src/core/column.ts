import { ColumnMetadata, ColumnType } from "./types";

export class ColumnBuilder<T extends ColumnType, S extends Omit<ColumnMetadata, "type"> = {}> {
	private metadata: ColumnMetadata<T>

	constructor(type: T, metadata?: ColumnMetadata<T>) {
		this.metadata = { type }
	}

	private with<K extends keyof S>(key: K): ColumnBuilder<T, S & Record<K, true>> {
		return new ColumnBuilder(this.metadata.type, { ...this.metadata, [key]: true })
	}

	primary(): ColumnBuilder<T, S & { primary: true; unique: true }> {
		return new ColumnBuilder(this.metadata.type, {
			...this.metadata,
			primary: true,
			unique: true
		})
	}

	unique() {
		return this.with("unique")
	}

	nullable() {
		return this.with("nullable")
	}

	autoIncrement(this: ColumnBuilder<"int", S>): ColumnBuilder<"int", S & { autoIncrement: true }> {
		return new ColumnBuilder(this.metadata.type, {
			...this.metadata,
			autoIncrement: true
		})
	}

	build(): ColumnMetadata<T> & S {
		return this.metadata as ColumnMetadata<T> & S
	}
}

export const int = () => new ColumnBuilder("int")
export const string = () => new ColumnBuilder("string")
export const boolean = () => new ColumnBuilder("boolean")