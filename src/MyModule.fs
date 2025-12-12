module MyModule

open WebSharper.JavaScript

let sayHello(name) =
    "hello " + name

let sayHelloAsync(name) = 
    async { return "hello " + name } 
    |> Promise.OfAsync
