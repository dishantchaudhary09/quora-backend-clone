const express = require("express");
const app = express();
const methodOverride = require("method-override");
const path = require("path");
const { v4: uuid } = require("uuid");

app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "public")));

let posts = [
  {
    id: uuid(),
    username: "dishant",
    content: "Learning backend development.",
    image: "https://picsum.photos/id/1011/300/200",
  },
  {
    id: uuid(),
    username: "rahul",
    content: "Express.js is awesome!",
    image: "https://picsum.photos/id/1025/300/200",
  },
  {
    id: uuid(),
    username: "priya",
    content: "Working on my first API.",
    image: "https://picsum.photos/id/1035/300/200",
  },
  {
    id: uuid(),
    username: "aman",
    content: "JavaScript makes web development fun.",
    image: "https://picsum.photos/id/1043/300/200",
  },
  {
    id: uuid(),
    username: "neha",
    content: "Practicing CRUD operations.",
    image: "https://picsum.photos/id/1062/300/200",
  },
];

app.get("/posts", (req, res) => {
  res.render("index.ejs", { posts });
});

app.get("/posts/new", (req, res) => {
  res.render("new.ejs");
});

app.post("/posts", (req, res) => {
  //   console.log(req.body);

  let { username, content, image } = req.body;
  let id = uuid();
  posts.push({ username, content, image, id });
  res.redirect("/posts");
});

app.get("/posts/:id", (req, res) => {
  let id = req.params.id;
  let post = posts.find((u) => u.id == id);
  if (!post) {
    return res.send("Post not found");
  } else {
    res.render("id.ejs", { post });
  }

});

app.patch("/posts/:id", (req, res) => {
  let id = req.params.id;
  let newContent = req.body.content;
  let post = posts.find((u) => u.id == id);
  post.content = newContent;
  // console.log(post);
  res.redirect("/posts");
});

app.get("/posts/:id/edit", (req, res) => {
  let id = req.params.id;
  let post = posts.find((u) => u.id == id);
  res.render('edit.ejs', { post });
});
app.delete("/posts/:id", (req, res) => {
  let id = req.params.id;
 
  posts = posts.filter((u) => u.id !== id);
  res.redirect("/posts");
})
app.listen(3000, () => {
  console.log("Server is running on port 3000....");
});
