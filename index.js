const express = require("express");
const app = express();
const methodOverride = require("method-override");
const path = require("path");
const { v4: uuid } = require("uuid");

app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "Views"));

app.use(express.static(path.join(__dirname, "public")));

let posts = [
 {
  id: uuid(),
  username: "rahul",
  content: "Just completed my first Express.js project!",
  image: "https://picsum.photos/id/1015/300/200",
},
{
  id: uuid(),
  username: "priya",
  content: "Learning React hooks every day.",
  image: "https://picsum.photos/id/1016/300/200",
},
{
  id: uuid(),
  username: "aman",
  content: "MongoDB is easier than I expected.",
  image: "https://picsum.photos/id/1018/300/200",
},
{
  id: uuid(),
  username: "neha",
  content: "Created my portfolio website today.",
  image: "https://picsum.photos/id/1020/300/200",
},
{
  id: uuid(),
  username: "rohit",
  content: "Debugging code feels satisfying.",
  image: "https://picsum.photos/id/1024/300/200",
},
{
  id: uuid(),
  username: "simran",
  content: "Node.js and Express make backend fun.",
  image: "https://picsum.photos/id/1025/300/200",
},
{
  id: uuid(),
  username: "arjun",
  content: "Started learning authentication with JWT.",
  image: "https://picsum.photos/id/1027/300/200",
},
{
  id: uuid(),
  username: "kavya",
  content: "Frontend and backend together make full stack.",
  image: "https://picsum.photos/id/1031/300/200",
},
{
  id: uuid(),
  username: "vikas",
  content: "Practicing JavaScript array methods today.",
  image: "https://picsum.photos/id/1033/300/200",
},
{
  id: uuid(),
  username: "pooja",
  content: "EJS templates are so useful!",
  image: "https://picsum.photos/id/1035/300/200",
},
{
  id: uuid(),
  username: "nikhil",
  content: "GitHub makes project management simple.",
  image: "https://picsum.photos/id/1036/300/200",
},
{
  id: uuid(),
  username: "meera",
  content: "Successfully deployed my Node app.",
  image: "https://picsum.photos/id/1037/300/200",
},
{
  id: uuid(),
  username: "aditya",
  content: "Learning REST APIs step by step.",
  image: "https://picsum.photos/id/1040/300/200",
},
{
  id: uuid(),
  username: "sneha",
  content: "Today's goal: build a CRUD application.",
  image: "https://picsum.photos/id/1041/300/200",
},
{
  id: uuid(),
  username: "karan",
  content: "Consistency is the key to becoming a developer.",
  image: "https://picsum.photos/id/1043/300/200",
},
];

app.get("/", (req, res) => {
  res.redirect("/posts");
});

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

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`PORT is running at ${PORT}`);
});
