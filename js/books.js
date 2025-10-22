const books = [
  {
    "imgSrc": "/book_php.png",
    "title": "Advanced PHP",
    "tagline": "From Zero to Hero",
    "year": "2023",
    "description": "\"Advanced PHP: From Zero to Hero\" is a groundbreaking book that unlocks the full potential of PHP programming. With meticulous detail, Lind guides readers through advanced concepts, empowering them to master complex topics such as object-oriented programming, database integration, and secure web application development. This comprehensive guide is a must-have for aspiring PHP developers seeking to elevate their skills to heroic heights."
  },
  {
    "imgSrc": "/book_css.png",
    "title": "CSS for Developers",
    "tagline": "A Visual Journey",
    "year": "2022",
    "description": "This work offers an immersive exploration of CSS that transcends mere syntax. Through vivid illustrations and practical examples, Lind demystifies the intricacies of CSS, equipping developers with the tools to craft stunning, responsive designs. This visual masterpiece is an indispensable companion for developers seeking to elevate their CSS skills and create visually captivating websites."
  },
  {
    "imgSrc": "/book_js.png",
    "title": "Advanced JavaScript",
    "tagline": "Frameworkless",
    "year": "2021",
    "description": "In \"Advanced JavaScript: Frameworkless,\" Tristan Wede Lind revolutionizes the approach to JavaScript development. Breaking free from the confines of frameworks, Lind delves into the core principles and advanced techniques that empower developers to create robust, scalable, and framework-independent JavaScript applications. This essential guide unveils the true potential of JavaScript, transforming developers into true masters of the language."
  },
  {
    "imgSrc": "/book_programming.png",
    "title": "Basic Programming",
    "tagline": "Algorithms and Beyond",
    "year": "2017",
    "description": "A definitive guide that demystifies the fundamentals of programming. With clarity and precision, Lind introduces readers to essential concepts such as variables, loops, and conditionals, while also delving into the world of algorithms. This comprehensive resource equips aspiring programmers with the foundational knowledge needed to embark on a successful coding journey."
  },
  {
    "imgSrc": "/book_js_basic.png",
    "title": "Basic JavaScript",
    "tagline": "Tweaking the Web",
    "year": "2017",
    "description": "\"Basic JavaScript\" is a transformative book that demystifies the building blocks of JavaScript. With practical examples and step-by-step instructions, Lind empowers readers to enhance websites with interactive elements and dynamic functionalities. This essential guide unlocks the power of JavaScript, enabling readers to tweak the web and create engaging user experiences."
  },
  {
    "imgSrc": "/book_front_end.png",
    "title": "Front-End Web Development",
    "tagline": "A Nice Introduction",
    "year": "2016",
    "description": "Tristan Wede Lind crafts a captivating journey into the world of front-end development. Lind artfully introduces readers to HTML, CSS, and JavaScript, unraveling the secrets of creating visually stunning and interactive websites. With its approachable style and comprehensive coverage, this book is the perfect starting point for aspiring front-end developers."
  }
]

const booksWrapper = document.querySelector("#books");

books.forEach(book => {
    const bookWrapper = document.createElement("section");
    bookWrapper.classList.add(".book_wrapper")
    const img = document.createElement("img");
    const title = document.createElement("h3");
    const tagline = document.createElement("p");
    const year = document.createElement("p");
    const description = document.createElement("p");

    img.src = `imgs${book.imgSrc}`;

    title.textContent = book.title;
    tagline.textContent = book.tagline;
    year.textContent = `(${book.year})`;
    description.textContent = book.description;

    let tagLineAndYear = document.createElement("div");
    tagLineAndYear.appendChild(tagline);
    tagLineAndYear.appendChild(year);
    tagLineAndYear.classList.add("tagline_year");
    // tagLineAndYear.appendChild(tagline);
    // tagLineAndYear.appendChild(year);

    bookWrapper.appendChild(img);
    bookWrapper.appendChild(title);
    bookWrapper.appendChild(tagLineAndYear);
    bookWrapper.appendChild(description);
    booksWrapper.appendChild(bookWrapper);
});
