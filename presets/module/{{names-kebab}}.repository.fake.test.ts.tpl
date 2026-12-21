import { run{{Name}}RepositoryContract } from './{{names-kebab}}.repository.contract.js'
import { createFake{{Name}}Repository } from './{{names-kebab}}.repository.fake.js'

run{{Name}}RepositoryContract('in-memory fake repo', () => ({
  repository: createFake{{Name}}Repository()
}))
