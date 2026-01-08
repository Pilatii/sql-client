import { Pool } from "pg"
import { Repository } from "./repository"
import { ModelDefinition } from "../core/model"

type RepositoriesFromModels<TModels extends Record<string, ModelDefinition<any>>> = { [K in keyof TModels]: Repository<TModels[K]["columns"]> }

export function createClient<TModels extends Record<string, ModelDefinition<any>>>(pool: Pool, models: TModels): RepositoriesFromModels<TModels> {
	const client: any = {}

	for (const key in models) {
		const model = models[key]
		client[key] = new Repository(model.table, pool)
	}

	return client
}
