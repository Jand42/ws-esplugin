import { sayHelloAsync } from './MyModule.fs'

(async () => 
    console.log(await sayHelloAsync("world"))
)()