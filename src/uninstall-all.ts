import servers from './servers.json'
import concurrently from 'concurrently'
import path from 'path'
import process from 'process'

const root = process.cwd()

const config = servers.map((item)=>({
    name: item,
    command: `npx rimraf "${path.join(root, "services",item, "node_modules")}" `
}))

concurrently(config)
