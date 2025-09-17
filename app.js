//    React code playground.  (Single div)

// const heading = React.createElement(
//     "h1",
//     {id: "heading", xyz: "abc"}, 
//     "Hello world from React!"
// );

// console.log(heading);

// const root = ReactDOM.createRoot(document.getElementById('root'));

// root.render(heading);

//   Let us create nasted div concept:

/*
<div id="parent">
    <div id="child">
        <h1 id="heading"></h1>
    </div>
</div>
*/

// const parent = React.createElement("div", {id: "parent"}, 
//     React.createElement("div", {id: "child"},
//     React.createElement("h1", {id: "heading"}, "Hello world from React!"),
//     React.createElement("h2", {id: "heading2"}, "Hello world from React!")
//     )
// );

// console.log(parent);

// const root = ReactDOM.createRoot(document.getElementById("root"));

// root.render(parent);

const parent = React.createElement("div", {id: "parent"}, 
    React.createElement("div", {id: "child1"},
    React.createElement("h1", {id: "heading"}, "Hello world from React!"),
    React.createElement("h2", {id: "heading2"}, "Hello world from React!")
    ),

    React.createElement("div", {id: "child2"},
    React.createElement("h1", {id: "heading"}, "Hello world from React!"),
    React.createElement("h2", {id: "heading2"}, "Hello world from React!")
    )
);

console.log(parent);

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(parent);