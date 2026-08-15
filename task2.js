class Post {
  constructor(id, name, author, text, additionDate, likesCount) {
    this.id = id;
    this.name = name;
    this.author = author;
    this.text = text;
    this.additionDate = additionDate;
    this._likesCount = likesCount;
  }

  textChange(updateText) {
    this.text = updateText;
  }
  likesAdd(likesCount) {
    this.likesCount++;
  }
  likeSub(likesCount) {
    this.likesCount--;
  }
  get likesCount() {
    return this._likesCount;
  }

  set likesCount(likesCount) {
    if (likesCount < 0) {
      throw RangeError("Кількість лайків не може бути від'ємною");
    }
    this._likesCount = likesCount;
  }
}

const now = new Date();

const post1 = new Post(
  1,
  "News",
  "Ivanov Ivan",
  "gnsdglkasfbsdosakmdbfas sadas",
  now,
  3,
);

console.log("post1 :>> ", post1.text);
post1.textChange("Its a new text");
console.log("post1 :>> ", post1.text);

console.log("post1 :>> ", post1.likesCount);
post1.likesAdd();
post1.likesAdd();
console.log("post1 :>> ", post1.likesCount);

post1.likeSub();
console.log("post1 :>> ", post1.likesCount);

try {
  post1.likesCount = -42;
} catch (err) {
  console.log(err);
}

post1.likesCount = 25;

console.log("likes post1:>> ", post1.likesCount);
