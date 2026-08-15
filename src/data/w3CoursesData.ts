export interface CourseLesson {
  id: string;
  chapterNumber: number;
  title: string;
  readingTime: string;
  description: string;
  explanation: string;
  syntaxExample: string;
  starterCode: string;
  language: 'html' | 'javascript' | 'python' | 'sql' | 'cpp' | 'java';
  exercisePrompt?: string;
  exerciseSolution?: string;
  expectedOutputKey?: string;
}

export interface W3Course {
  id: string;
  title: string;
  category: string;
  badge: string;
  iconName: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  durationHours: number;
  lessonsCount: number;
  description: string;
  color: string;
  bgGradient: string;
  tags: string[];
  prerequisites: string;
  careerPath: string;
  lessons: CourseLesson[];
  quizzes: {
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  }[];
}

export const W3_COURSES: W3Course[] = [
  {
    id: 'html',
    title: 'HTML5 Web Development',
    category: 'HTML & CSS',
    badge: 'CORE FOUNDATION',
    iconName: 'Code',
    level: 'Beginner',
    durationHours: 6,
    lessonsCount: 6,
    description: 'Master HTML5 markup, semantic tags, tables, forms, media, audio/video, and modern accessible web page architecture.',
    color: 'text-orange-500',
    bgGradient: 'from-orange-500/20 to-amber-500/10',
    tags: ['html', 'html5', 'markup', 'frontend', 'web', 'w3schools'],
    prerequisites: 'No prior programming experience required. Perfect for absolute beginners.',
    careerPath: 'Frontend Web Developer, UI/UX Designer, Full Stack Web Engineer',
    lessons: [
      {
        id: 'html-ch-1',
        chapterNumber: 1,
        title: 'Chapter 1: HTML Introduction & Document Skeleton',
        readingTime: '5 min read',
        description: 'Understand the basic structure of HTML: DOCTYPE, <html>, <head>, <title>, and <body> tags.',
        explanation: `HTML (HyperText Markup Language) is the standard markup language used to create web pages.
It describes the structure of a Web page using a series of elements. Elements tell the browser how to display the content.

Key Concepts:
• <!DOCTYPE html> declaration defines that this document is an HTML5 document.
• <html> element is the root element of an HTML page.
• <head> contains meta-information about the HTML page (such as title, charset, stylesheets).
• <title> specifies a title for the HTML page displayed in the browser tab.
• <body> contains all visible contents such as headings, paragraphs, images, hyperlinks, tables, and lists.`,
        syntaxExample: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <title>My First HTML Page</title>
  </head>
  <body>
    <h1>Hello World!</h1>
    <p>This is my first paragraph in HTML.</p>
  </body>
</html>`,
        starterCode: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Careermid HTML Lab</title>
  <style>
    body { font-family: 'Segoe UI', sans-serif; padding: 24px; background: #f8fafc; color: #0f172a; }
    .card { background: white; padding: 24px; border-radius: 16px; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1); border: 1px solid #e2e8f0; }
    h1 { color: #1e3a8a; margin-top: 0; }
    p { color: #475569; line-height: 1.6; }
    button { background: #1e3a8a; color: white; border: none; padding: 10px 20px; border-radius: 8px; font-weight: bold; cursor: pointer; }
    button:hover { background: #0f172a; }
  </style>
</head>
<body>
  <div class="card">
    <h1>🚀 Welcome to W3 HTML Academy!</h1>
    <p>You have just created your first functional HTML5 web page.</p>
    <button onclick="alert('Congratulations! You completed Chapter 1!')">Click to Test Code</button>
  </div>
</body>
</html>`,
        language: 'html',
        exercisePrompt: 'Add an <h2> subtitle underneath the <h1> that says "Chapter 1 Practice Exercise".',
        exerciseSolution: `<h2>Chapter 1 Practice Exercise</h2>`,
      },
      {
        id: 'html-ch-2',
        chapterNumber: 2,
        title: 'Chapter 2: HTML Headings, Paragraphs & Text Formatting',
        readingTime: '6 min read',
        description: 'Explore <h1> to <h6> heading tags, paragraph formatting, <strong>, <em>, <mark>, and line breaks.',
        explanation: `HTML headings are defined with the <h1> to <h6> tags.
• <h1> defines the most important heading (usually only one per page for SEO).
• <h6> defines the least important heading.
• <p> defines a paragraph. Browsers automatically add whitespace before and after each paragraph.
• <strong> makes text bold and signals semantic importance.
• <em> emphasizes text with italics.
• <mark> highlights text with a yellow background.
• <br> inserts a single line break without creating a new paragraph.`,
        syntaxExample: `<h1>Main Page Title</h1>
<h2>Section Subheading</h2>
<p>This is standard text with <strong>bold emphasis</strong> and <em>italic style</em>.</p>
<p>Important note: <mark>Deadline is tomorrow!</mark></p>`,
        starterCode: `<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: system-ui, sans-serif; padding: 20px; background: #eff6ff; }
    .box { background: white; padding: 20px; border-radius: 12px; border: 1px solid #bfdbfe; }
    h1 { color: #1e40af; }
    h2 { color: #2563eb; }
    mark { background: #fef08a; padding: 2px 6px; border-radius: 4px; font-weight: bold; }
  </style>
</head>
<body>
  <div class="box">
    <h1>Staff Selection Commission (SSC CGL)</h1>
    <h2>Assistant Section Officer Vacancy</h2>
    <p>Candidates must submit application before the <mark>Last Date: 30 August 2026</mark>.</p>
    <p>Qualification Required: <strong>Graduation in Any Stream</strong>.<br>Age Limit: <em>18 to 30 Years</em>.</p>
  </div>
</body>
</html>`,
        language: 'html',
        exercisePrompt: 'Add a <h3> heading with the text "Selection Stages" followed by a paragraph with <strong>Tier 1 & Tier 2 CBT</strong>.',
        exerciseSolution: `<h3>Selection Stages</h3>\n<p><strong>Tier 1 & Tier 2 CBT</strong></p>`,
      },
      {
        id: 'html-ch-3',
        chapterNumber: 3,
        title: 'Chapter 3: HTML Links, Anchors & Media Images',
        readingTime: '7 min read',
        description: 'Create hyperlinks with the <a> tag, target attributes, and embed responsive images with <img>.',
        explanation: `HTML links are defined with the <a> tag.
• The \`href\` attribute specifies the URL destination of the link.
• \`target="_blank"\` opens the linked document in a new window or tab.
• Images are defined with the <img> tag (a self-closing tag).
• The \`src\` attribute contains the image path or URL.
• The \`alt\` attribute specifies an alternate text for screen readers or broken image links.`,
        syntaxExample: `<!-- Hyperlink -->
<a href="https://ssc.gov.in" target="_blank">Visit Official SSC Portal</a>

<!-- Image -->
<img src="https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d" alt="Coding workspace" width="300" height="200" />`,
        starterCode: `<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: sans-serif; padding: 20px; background: #0f172a; color: white; }
    .card { background: #1e293b; padding: 20px; border-radius: 16px; border: 1px solid #334155; max-width: 480px; }
    a.btn { display: inline-block; background: #38bdf8; color: #0f172a; padding: 10px 18px; border-radius: 8px; text-decoration: none; font-weight: bold; margin-top: 12px; }
    a.btn:hover { background: #7dd3fc; }
    img { width: 100%; height: 180px; object-fit: cover; border-radius: 12px; margin-top: 12px; }
  </style>
</head>
<body>
  <div class="card">
    <h2>India Career Portal Links</h2>
    <p>Access direct recruitment notifications and official PDF circulars.</p>
    <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&auto=format&fit=crop&q=60" alt="Tech Team" />
    <br>
    <a href="https://upsc.gov.in" target="_blank" class="btn">Open Official Portal ↗</a>
  </div>
</body>
</html>`,
        language: 'html',
      },
      {
        id: 'html-ch-4',
        chapterNumber: 4,
        title: 'Chapter 4: HTML Tables & Structured Data Lists',
        readingTime: '8 min read',
        description: 'Organize complex recruitment data using <table>, <tr>, <th>, <td>, <ul>, and <ol> tags.',
        explanation: `HTML tables allow web developers to arrange data into rows and columns.
• <table> defines the table container.
• <tr> defines a table row.
• <th> defines a table header cell (bold and centered by default).
• <td> defines a standard table data cell.
• <ul> creates an unordered bulleted list.
• <ol> creates an ordered numbered list.`,
        syntaxExample: `<table border="1">
  <tr>
    <th>Exam Name</th>
    <th>Vacancies</th>
  </tr>
  <tr>
    <td>UPSC CSE</td>
    <td>1,056</td>
  </tr>
</table>`,
        starterCode: `<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: sans-serif; padding: 20px; background: #f8fafc; }
    table { width: 100%; border-collapse: collapse; background: white; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1); }
    th { background: #1e3a8a; color: white; text-align: left; padding: 12px 16px; font-size: 14px; }
    td { padding: 12px 16px; border-bottom: 1px solid #e2e8f0; font-size: 13px; color: #334155; }
    tr:hover { background: #f1f5f9; }
    .badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 12px; font-weight: bold; font-size: 11px; }
  </style>
</head>
<body>
  <h2>2026 Recruitment Cutoff & Vacancies</h2>
  <table>
    <tr>
      <th>Organization</th>
      <th>Post Name</th>
      <th>Vacancies</th>
      <th>Status</th>
    </tr>
    <tr>
      <td><strong>SSC CGL 2026</strong></td>
      <td>Assistant Section Officer</td>
      <td>17,720 Posts</td>
      <td><span class="badge">Active</span></td>
    </tr>
    <tr>
      <td><strong>IBPS PO XIV</strong></td>
      <td>Probationary Officer</td>
      <td>4,455 Posts</td>
      <td><span class="badge">Active</span></td>
    </tr>
    <tr>
      <td><strong>UPSC CAPF</strong></td>
      <td>Assistant Commandant</td>
      <td>506 Posts</td>
      <td><span class="badge">Active</span></td>
    </tr>
  </table>
</body>
</html>`,
        language: 'html',
      },
      {
        id: 'html-ch-5',
        chapterNumber: 5,
        title: 'Chapter 5: HTML Forms & User Input Controls',
        readingTime: '9 min read',
        description: 'Collect user data using text fields, emails, passwords, radio buttons, checkboxes, selects, and textareas.',
        explanation: `An HTML form is used to collect user input. The user input is most often sent to a server for processing.
• <form> element is a container for different types of input elements.
• <input type="text"> defines a single-line text input field.
• <input type="email"> enforces email address formatting.
• <input type="password"> masks characters for privacy.
• <select> and <option> create drop-down select lists.
• <textarea> defines a multi-line text input control.
• <button type="submit"> submits the form data.`,
        syntaxExample: `<form action="/submit-job" method="POST">
  <label for="fullname">Full Name:</label>
  <input type="text" id="fullname" name="fullname" required />

  <label for="domain">Target Career:</label>
  <select id="domain" name="domain">
    <option value="govt">Central Govt (UPSC/SSC)</option>
    <option value="bank">Banking (IBPS/SBI)</option>
  </select>

  <button type="submit">Submit Application</button>
</form>`,
        starterCode: `<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: system-ui, sans-serif; padding: 20px; background: #eff6ff; }
    form { background: white; max-width: 400px; padding: 24px; border-radius: 16px; box-shadow: 0 10px 15px -3px rgba(0,0,0,0.1); border: 1px solid #bfdbfe; }
    label { display: block; font-size: 12px; font-weight: bold; color: #1e3a8a; margin-top: 12px; margin-bottom: 4px; }
    input, select, textarea, button { width: 100%; padding: 10px; border-radius: 8px; border: 1px solid #cbd5e1; box-sizing: border-box; font-size: 13px; }
    input:focus, select:focus { outline: 2px solid #2563eb; border-color: transparent; }
    button { background: #1e3a8a; color: white; font-weight: bold; border: none; margin-top: 16px; cursor: pointer; }
    button:hover { background: #0f172a; }
  </style>
</head>
<body>
  <form onsubmit="event.preventDefault(); alert('Application Submitted for Candidate: ' + document.getElementById('cname').value);">
    <h3 style="margin-top:0; color:#1e3a8a;">Quick Job Application</h3>
    <label>Full Name:</label>
    <input type="text" id="cname" placeholder="e.g. Rahul Sharma" required />

    <label>Email Address:</label>
    <input type="email" placeholder="rahul@example.com" required />

    <label>Preferred Sector:</label>
    <select id="sector">
      <option>Staff Selection Commission (SSC)</option>
      <option>Banking & Finance (IBPS / SBI)</option>
      <option>Software Engineering & AI</option>
    </select>

    <button type="submit">Submit Application 🚀</button>
  </form>
</body>
</html>`,
        language: 'html',
      },
      {
        id: 'html-ch-6',
        chapterNumber: 6,
        title: 'Chapter 6: HTML5 Semantic Elements & Capstone Project',
        readingTime: '10 min read',
        description: 'Construct modern accessible websites with <header>, <nav>, <main>, <section>, <article>, and <footer>.',
        explanation: `Semantic HTML tags provide meaning to both the browser and the developer about what kind of content they contain.
• <header> defines a header for a document or section.
• <nav> defines a container for navigation links.
• <main> specifies the main content of the document.
• <section> defines a thematic grouping of content.
• <article> specifies independent, self-contained content.
• <aside> defines content aside from the page content (like a sidebar).
• <footer> defines a footer for a document or section.`,
        syntaxExample: `<body>
  <header>
    <h1>Careermid Academy</h1>
    <nav><a href="#home">Home</a> | <a href="#courses">Courses</a></nav>
  </header>
  <main>
    <section>
      <h2>Active Government Job Drives</h2>
      <article><h3>SSC CGL 2026</h3><p>17,720 Vacancies</p></article>
    </section>
  </main>
  <footer>
    <p>© 2026 Careermid Portal. All Rights Reserved.</p>
  </footer>
</body>`,
        starterCode: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Careermid Semantic Portal</title>
  <style>
    body { font-family: 'Segoe UI', sans-serif; margin: 0; background: #f8fafc; color: #0f172a; }
    header { background: #1e3a8a; color: white; padding: 16px 24px; display: flex; justify-content: space-between; align-items: center; }
    nav a { color: #93c5fd; text-decoration: none; margin-left: 16px; font-weight: bold; font-size: 14px; }
    nav a:hover { color: white; }
    main { max-width: 800px; margin: 24px auto; padding: 0 16px; }
    section { background: white; padding: 20px; border-radius: 16px; border: 1px solid #e2e8f0; margin-bottom: 20px; }
    article { border-left: 4px solid #3b82f6; padding-left: 12px; margin: 12px 0; }
    footer { background: #0f172a; color: #94a3b8; text-align: center; padding: 16px; font-size: 12px; }
  </style>
</head>
<body>
  <header>
    <div style="font-weight:900; font-size:18px;">Careermid.com</div>
    <nav>
      <a href="#jobs">Jobs</a>
      <a href="#results">Results</a>
      <a href="#w3">W3 Courses</a>
    </nav>
  </header>

  <main>
    <section>
      <h2>🔥 Today's Top Notifications</h2>
      <article>
        <h3>UPSC Civil Services 2026</h3>
        <p>1,056 vacancies for IAS, IPS & IFS Group A officers.</p>
      </article>
      <article>
        <h3>Railway RRB NTPC 2026</h3>
        <p>11,558 vacancies for Station Master & Commercial Clerks.</p>
      </article>
    </section>
  </main>

  <footer>
    <p>© 2026 Careermid India Portal • Verified Job Engine</p>
  </footer>
</body>
</html>`,
        language: 'html',
      }
    ],
    quizzes: [
      {
        question: 'Which HTML tag is used to define an internal style sheet?',
        options: ['<script>', '<style>', '<css>', '<design>'],
        correctIndex: 1,
        explanation: 'The <style> tag is used inside the <head> section to define CSS for an HTML page.'
      },
      {
        question: 'Which character is used to indicate an end tag in HTML?',
        options: ['*', '/', '<', '^'],
        correctIndex: 1,
        explanation: 'Closing tags in HTML use a forward slash, such as </p> or </div>.'
      },
      {
        question: 'Which HTML element is used to specify a footer for a document or section?',
        options: ['<bottom>', '<section>', '<footer>', '<foot>'],
        correctIndex: 2,
        explanation: 'The <footer> element specifies a footer for a document or section.'
      }
    ]
  },
  {
    id: 'css',
    title: 'CSS3 Styling & Modern Layouts',
    category: 'HTML & CSS',
    badge: 'POPULAR',
    iconName: 'Palette',
    level: 'Beginner',
    durationHours: 8,
    lessonsCount: 5,
    description: 'Learn modern CSS styling, Flexbox, CSS Grid, media queries, animations, gradients, shadows, and responsive design.',
    color: 'text-blue-500',
    bgGradient: 'from-blue-500/20 to-indigo-500/10',
    tags: ['css', 'css3', 'styling', 'flexbox', 'grid', 'design'],
    prerequisites: 'Basic HTML understanding',
    careerPath: 'Frontend Developer, UI/UX Designer, Creative Technologist',
    lessons: [
      {
        id: 'css-ch-1',
        chapterNumber: 1,
        title: 'Chapter 1: CSS Syntax, Selectors & Colors',
        readingTime: '5 min read',
        description: 'Understand CSS rules, element selectors, classes (.name), IDs (#name), and hex/rgb color properties.',
        explanation: `CSS (Cascading Style Sheets) is used to format the layout of a webpage.
With CSS, you can control the color, font, size of text, spacing between elements, how elements are positioned, background images, and responsive displays.

Key Selectors:
• Element Selector: \`p { color: blue; }\` selects all <p> elements.
• Class Selector: \`.highlight { background: yellow; }\` selects elements with \`class="highlight"\`.
• ID Selector: \`#header { font-size: 24px; }\` selects the unique element with \`id="header"\`.`,
        syntaxExample: `/* Element Selector */
h1 {
  color: #1e3a8a;
  font-size: 28px;
}

/* Class Selector */
.job-card {
  background: white;
  border-radius: 16px;
  padding: 20px;
  box-shadow: 0 4px 6px rgba(0,0,0,0.1);
}`,
        starterCode: `<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: system-ui, sans-serif; padding: 20px; background: #0f172a; color: white; }
    .card { background: #1e293b; border: 2px solid #38bdf8; padding: 24px; border-radius: 16px; max-width: 400px; }
    .title { color: #38bdf8; font-size: 22px; font-weight: 800; margin: 0 0 8px 0; }
    .salary { color: #4ade80; font-weight: 900; font-size: 16px; }
    .badge { background: #0284c7; color: white; padding: 4px 10px; border-radius: 20px; font-size: 11px; font-weight: bold; }
  </style>
</head>
<body>
  <div class="card">
    <span class="badge">UPSC CSE 2026</span>
    <h2 class="title">Civil Services IAS Officer</h2>
    <p>Join India's premier administrative service.</p>
    <div class="salary">Salary: ₹56,100 - ₹1,77,500 / month</div>
  </div>
</body>
</html>`,
        language: 'html',
      },
      {
        id: 'css-ch-2',
        chapterNumber: 2,
        title: 'Chapter 2: CSS Box Model, Margins & Padding',
        readingTime: '6 min read',
        description: 'Master content, padding, border, and margin - the essential dimensions of every web element.',
        explanation: `All HTML elements can be considered as boxes. In CSS, the term "box model" is used when talking about design and layout.
The CSS box model consists of:
• Content: The content of the box, where text and images appear.
• Padding: Clears an area around the content. The padding is transparent.
• Border: A border that goes around the padding and content.
• Margin: Clears an area outside the border. The margin is transparent.
• \`box-sizing: border-box;\` includes padding and border in an element's total width and height!`,
        syntaxExample: `.box {
  width: 300px;
  padding: 20px;
  border: 2px solid #3b82f6;
  margin: 16px auto;
  box-sizing: border-box;
}`,
        starterCode: `<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: sans-serif; background: #f1f5f9; padding: 20px; }
    .box-model-demo {
      background-color: #dbeafe; /* Padding Area */
      border: 4px dashed #2563eb; /* Border Area */
      padding: 24px;
      margin: 20px auto;
      max-width: 420px;
      border-radius: 16px;
    }
    .inner-content {
      background-color: #1e40af; /* Content Area */
      color: white;
      padding: 16px;
      border-radius: 8px;
      text-align: center;
      font-weight: bold;
    }
  </style>
</head>
<body>
  <h2>CSS Box Model Visualizer</h2>
  <div class="box-model-demo">
    <div class="inner-content">
      Content Box (Text & Media)
    </div>
  </div>
</body>
</html>`,
        language: 'html',
      },
      {
        id: 'css-ch-3',
        chapterNumber: 3,
        title: 'Chapter 3: CSS Flexbox Responsive Layouts',
        readingTime: '8 min read',
        description: 'Build flexible one-dimensional layouts with display: flex, justify-content, align-items, and flex-wrap.',
        explanation: `The Flexible Box Layout Module makes it easier to design flexible responsive layout structures without using float or positioning.
• \`display: flex;\` activates flexbox on a parent container.
• \`justify-content: space-between | center | flex-start;\` aligns items along the main axis.
• \`align-items: center | flex-start | stretch;\` aligns items along the cross axis.
• \`gap: 16px;\` defines spacing between flex items.
• \`flex-wrap: wrap;\` allows items to wrap into multiple rows on mobile screens.`,
        syntaxExample: `.flex-container {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
}`,
        starterCode: `<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: sans-serif; background: #0f172a; color: white; padding: 20px; }
    .flex-grid { display: flex; gap: 16px; flex-wrap: wrap; }
    .job-card { background: #1e293b; border: 1px solid #334155; padding: 20px; border-radius: 16px; flex: 1 1 200px; }
    .job-card:hover { transform: translateY(-4px); border-color: #38bdf8; transition: all 0.2s ease; }
    .badge { background: #0284c7; color: white; padding: 4px 10px; border-radius: 12px; font-size: 11px; font-weight: bold; }
    h3 { margin: 10px 0 6px 0; color: #f8fafc; font-size: 16px; }
    p { margin: 0; color: #94a3b8; font-size: 13px; }
  </style>
</head>
<body>
  <h2>Flexbox Job Cards Grid</h2>
  <div class="flex-grid">
    <div class="job-card">
      <span class="badge">SSC CGL</span>
      <h3>Assistant Officer</h3>
      <p>17,720 Openings</p>
    </div>
    <div class="job-card">
      <span class="badge">IBPS PO</span>
      <h3>Bank Officer</h3>
      <p>4,455 Openings</p>
    </div>
    <div class="job-card">
      <span class="badge">RRB NTPC</span>
      <h3>Station Master</h3>
      <p>11,558 Openings</p>
    </div>
  </div>
</body>
</html>`,
        language: 'html',
      },
      {
        id: 'css-ch-4',
        chapterNumber: 4,
        title: 'Chapter 4: CSS Grid Two-Dimensional Architecture',
        readingTime: '9 min read',
        description: 'Construct complex two-dimensional dashboard layouts with grid-template-columns and fr units.',
        explanation: `CSS Grid Layout is the most powerful layout system available in CSS. It is a 2-dimensional system, meaning it can handle both columns and rows.
• \`display: grid;\` defines a grid container.
• \`grid-template-columns: repeat(3, 1fr);\` creates 3 equal-width responsive columns.
• \`grid-gap: 20px;\` sets the gap between columns and rows.
• \`grid-column: span 2;\` lets an item stretch across multiple columns.`,
        syntaxExample: `.grid-container {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
}`,
        starterCode: `<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: system-ui, sans-serif; padding: 20px; background: #f8fafc; }
    .dashboard-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 16px;
    }
    .stat-card {
      background: white;
      padding: 20px;
      border-radius: 16px;
      border: 1px solid #e2e8f0;
      box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05);
    }
    .stat-val { font-size: 28px; font-weight: 900; color: #1e3a8a; margin: 8px 0 0 0; }
    .stat-lbl { font-size: 12px; font-weight: bold; color: #64748b; text-transform: uppercase; }
  </style>
</head>
<body>
  <h2>Recruitment Dashboard (CSS Grid)</h2>
  <div class="dashboard-grid">
    <div class="stat-card">
      <div class="stat-lbl">Active Govt Vacancies</div>
      <div class="stat-val">42,500+</div>
    </div>
    <div class="stat-card">
      <div class="stat-lbl">Declared Exam Results</div>
      <div class="stat-val">12 Today</div>
    </div>
    <div class="stat-card">
      <div class="stat-lbl">Admit Cards Live</div>
      <div class="stat-val">8 Portals</div>
    </div>
  </div>
</body>
</html>`,
        language: 'html',
      },
      {
        id: 'css-ch-5',
        chapterNumber: 5,
        title: 'Chapter 5: CSS Media Queries & Responsive Design',
        readingTime: '8 min read',
        description: 'Make web applications look stunning on smartphones, tablets, and wide desktop screens.',
        explanation: `Media queries are a key component of responsive web design.
They allow you to apply CSS styles based on device characteristics, such as screen width or orientation.
• \`@media (max-width: 768px)\` applies styles on mobile and tablet devices.
• \`@media (min-width: 1024px)\` applies styles on desktop screens.`,
        syntaxExample: `@media (max-width: 768px) {
  .flex-container {
    flex-direction: column;
  }
}`,
        starterCode: `<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: sans-serif; padding: 20px; background: #0f172a; color: white; }
    .nav-bar { display: flex; justify-content: space-between; background: #1e293b; padding: 16px; border-radius: 12px; }
    
    /* Responsive Media Query */
    @media (max-width: 600px) {
      .nav-bar { flex-direction: column; text-align: center; gap: 10px; }
    }
  </style>
</head>
<body>
  <h2>Responsive Navigation Bar</h2>
  <div class="nav-bar">
    <div><strong>Careermid Portal</strong></div>
    <div>Jobs • Results • W3 Courses</div>
  </div>
</body>
</html>`,
        language: 'html',
      }
    ],
    quizzes: [
      {
        question: 'Which property is used to change the background color in CSS?',
        options: ['color', 'bg', 'background-color', 'canvas-color'],
        correctIndex: 2,
        explanation: 'background-color specifies the background color of an HTML element.'
      },
      {
        question: 'Which CSS property controls the layout axis in Flexbox?',
        options: ['flex-direction', 'flex-axis', 'flex-flow-direction', 'flex-align'],
        correctIndex: 0,
        explanation: 'flex-direction sets how flex items are placed in the flex container (row or column).'
      }
    ]
  },
  {
    id: 'javascript',
    title: 'JavaScript Modern (ES6+)',
    category: 'JavaScript',
    badge: 'CORE TECH',
    iconName: 'Zap',
    level: 'Intermediate',
    durationHours: 12,
    lessonsCount: 6,
    description: 'Master variables, arrow functions, DOM manipulation, promises, async/await, REST APIs, and event handling.',
    color: 'text-amber-500',
    bgGradient: 'from-amber-500/20 to-yellow-500/10',
    tags: ['javascript', 'js', 'es6', 'frontend', 'web', 'scripting'],
    prerequisites: 'Basic HTML & CSS knowledge',
    careerPath: 'Full Stack Engineer, Frontend Engineer, Node.js Backend Developer',
    lessons: [
      {
        id: 'js-ch-1',
        chapterNumber: 1,
        title: 'Chapter 1: JavaScript Variables, Data Types & Operators',
        readingTime: '6 min read',
        description: 'Learn let, const, strings, numbers, booleans, objects, arrays, and template literals.',
        explanation: `JavaScript is the programming language of the Web. It can calculate, manipulate, and validate data.
• \`let\`: Block-scoped variable that can be reassigned.
• \`const\`: Block-scoped variable that cannot be reassigned (immutable reference).
• Template literals (backticks \`\${variable}\`) allow string interpolation.`,
        syntaxExample: `const examName = "SSC CGL 2026";
let vacancies = 17720;
const isLive = true;

console.log(\`Exam \${examName} has \${vacancies} active vacancies.\`);`,
        starterCode: `// JavaScript Variables & Types
const candidateName = "Priya Sharma";
let examScore = 142.5;
const cutoffScore = 137.5;
const isQualified = examScore >= cutoffScore;

console.log("=== Recruitment Eligibility Check ===");
console.log("Candidate:", candidateName);
console.log("Score Scored:", examScore);
console.log("Exam Cutoff:", cutoffScore);
console.log("Status Qualified:", isQualified ? "YES ✅ (Mains Qualified)" : "NO ❌");`,
        language: 'javascript',
      },
      {
        id: 'js-ch-2',
        chapterNumber: 2,
        title: 'Chapter 2: Functions & ES6 Arrow Syntax',
        readingTime: '7 min read',
        description: 'Write reusable functions, default parameters, return statements, and arrow functions `() => {}`.',
        explanation: `A JavaScript function is a block of code designed to perform a particular task.
Arrow functions were introduced in ES6. They allow us to write shorter function syntax.`,
        syntaxExample: `// Traditional Function
function calculateTotal(written, interview) {
  return written + interview;
}

// ES6 Arrow Function
const calculateTotalArrow = (written, interview) => written + interview;`,
        starterCode: `// Function to calculate salary package & grade pay
const calculateSalary = (basicPay, hraPercent = 27, daPercent = 50) => {
  const hra = basicPay * (hraPercent / 100);
  const da = basicPay * (daPercent / 100);
  const grossSalary = basicPay + hra + da;
  return {
    basicPay,
    hra,
    da,
    grossSalary
  };
};

const payLevel7 = calculateSalary(44900);
console.log("=== Pay Level 7 Assistant Section Officer ===");
console.log("Basic Pay: ₹", payLevel7.basicPay);
console.log("HRA Allowance: ₹", payLevel7.hra);
console.log("DA Dearness Allowance: ₹", payLevel7.da);
console.log("Gross Monthly Salary: ₹", payLevel7.grossSalary);`,
        language: 'javascript',
      },
      {
        id: 'js-ch-3',
        chapterNumber: 3,
        title: 'Chapter 3: Arrays, Array Methods & Data Filtering',
        readingTime: '8 min read',
        description: 'Manipulate lists using .map(), .filter(), .reduce(), .find(), and .includes().',
        explanation: `Array methods allow you to transform and filter recruitment collections cleanly without writing manual for-loops.
• \`.filter()\`: Creates a new array with all elements that pass the test condition.
• \`.map()\`: Creates a new array populated with the results of calling a provided function on every element.
• \`.reduce()\`: Executes a reducer function on each element, resulting in a single output value.`,
        syntaxExample: `const jobs = [
  { title: "UPSC CSE", vacancies: 1056 },
  { title: "SSC CGL", vacancies: 17720 }
];

const bigDrives = jobs.filter(j => j.vacancies > 5000);`,
        starterCode: `// Data Filtering & Mapping
const recruitmentList = [
  { exam: "SSC CGL 2026", vacancies: 17720, sector: "Govt Central" },
  { exam: "IBPS PO XIV", vacancies: 4455, sector: "Banking" },
  { exam: "RRB NTPC", vacancies: 11558, sector: "Railways" },
  { exam: "TCS Off-Campus", vacancies: 12000, sector: "IT" }
];

// Filter mega drives (> 10,000 openings)
const megaDrives = recruitmentList.filter(job => job.vacancies >= 10000);
console.log("📌 Mega Recruitment Drives (>= 10k Vacancies):");
megaDrives.forEach(job => console.log(\`• \${job.exam} -> \${job.vacancies.toLocaleString()} vacancies\`);

// Sum total vacancies using .reduce()
const totalVacancies = recruitmentList.reduce((acc, job) => acc + job.vacancies, 0);
console.log("\\n📊 Total Openings Combined:", totalVacancies.toLocaleString());`,
        language: 'javascript',
      },
      {
        id: 'js-ch-4',
        chapterNumber: 4,
        title: 'Chapter 4: DOM Manipulation & Event Listeners',
        readingTime: '9 min read',
        description: 'Select HTML elements with document.querySelector(), modify text, and listen to clicks.',
        explanation: `The HTML DOM (Document Object Model) is an interface that treats an HTML document as a tree structure wherein each node is an object representing a part of the document.
JavaScript can change all the HTML elements, attributes, CSS styles, and react to all existing HTML events in the page.`,
        syntaxExample: `const btn = document.querySelector('#apply-btn');
btn.addEventListener('click', () => {
  document.querySelector('#status').innerText = 'Applied Successfully!';
});`,
        starterCode: `// Interactive DOM Script
let bookmarkCount = 0;

function bookmarkJob(jobName) {
  bookmarkCount++;
  console.log(\`✅ Bookmarked \${jobName}! Total saved jobs: \${bookmarkCount}\`);
}

bookmarkJob("UPSC Civil Services 2026");
bookmarkJob("SSC CGL Assistant Officer");
bookmarkJob("Google India SDE 2");`,
        language: 'javascript',
      },
      {
        id: 'js-ch-5',
        chapterNumber: 5,
        title: 'Chapter 5: Asynchronous JavaScript, Promises & Fetch API',
        readingTime: '9 min read',
        description: 'Fetch data from REST APIs asynchronously using async/await without blocking the browser UI.',
        explanation: `Asynchronous programming is a technique that enables your program to start a potentially long-running task and still be able to be responsive to other events while that task runs.
The \`async\` and \`await\` keywords make asynchronous code look and behave like synchronous code!`,
        syntaxExample: `async function fetchLiveVacancies() {
  try {
    const response = await fetch('https://api.careermid.com/jobs');
    const data = await response.json();
    console.log(data);
  } catch (error) {
    console.error('Error fetching jobs:', error);
  }
}`,
        starterCode: `// Async/Await API Simulation
async function loadPortalNotifications() {
  console.log("📡 Connecting to Central Recruitment Server...");

  const fetchPromise = new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        status: 200,
        serverTime: "Live 2026 Sync",
        activeDrives: [
          { name: "UPSC CSE 2026", cutoff: 89.5 },
          { name: "SSC CGL 2026", cutoff: 137.5 }
        ]
      });
    }, 600);
  });

  const response = await fetchPromise;
  console.log("✅ Data Received Successfully!");
  console.log("Server Time:", response.serverTime);
  console.log("Active Drives:", response.activeDrives);
}

loadPortalNotifications();`,
        language: 'javascript',
      },
      {
        id: 'js-ch-6',
        chapterNumber: 6,
        title: 'Chapter 6: JavaScript Classes, Modules & ES6 Projects',
        readingTime: '10 min read',
        description: 'Object-Oriented Programming with ES6 Classes, constructors, methods, and export/import.',
        explanation: `JavaScript Classes are a syntax over JavaScript's existing prototype-based inheritance.
They provide a clean syntax to create objects and deal with inheritance.`,
        syntaxExample: `class JobApplication {
  constructor(candidateName, targetJob) {
    this.candidateName = candidateName;
    this.targetJob = targetJob;
    this.appliedAt = new Date();
  }

  getSummary() {
    return \`\${this.candidateName} applied for \${this.targetJob}\`;
  }
}`,
        starterCode: `// ES6 Class Definition
class CandidatePortal {
  constructor(candidateName, targetSector) {
    this.candidateName = candidateName;
    this.targetSector = targetSector;
    this.applications = [];
  }

  apply(jobTitle) {
    this.applications.push({
      jobTitle,
      timestamp: new Date().toLocaleTimeString()
    });
    console.log(\`🎯 \${this.candidateName} submitted application for \${jobTitle}\`);
  }

  showPortfolio() {
    console.log(\`=== Candidate Portfolio: \${this.candidateName} (\${this.targetSector}) ===\`);
    console.log("Submitted Applications:", this.applications);
  }
}

const user1 = new CandidatePortal("Amit Verma", "Banking & SSC");
user1.apply("SSC CGL Assistant Section Officer");
user1.apply("IBPS PO Probationary Officer");
user1.showPortfolio();`,
        language: 'javascript',
      }
    ],
    quizzes: [
      {
        question: 'Which keyword declares a block-scoped variable in modern JavaScript?',
        options: ['var', 'let', 'set', 'define'],
        correctIndex: 1,
        explanation: '`let` and `const` provide block scope in modern ES6 JavaScript.'
      },
      {
        question: 'Which array method creates a new array with all elements that pass a test?',
        options: ['map()', 'filter()', 'forEach()', 'push()'],
        correctIndex: 1,
        explanation: '`filter()` creates a new array with elements that return true for the test function.'
      }
    ]
  },
  {
    id: 'python',
    title: 'Python 3 Programming',
    category: 'Python',
    badge: 'HOT CAREER',
    iconName: 'Terminal',
    level: 'Beginner',
    durationHours: 10,
    lessonsCount: 5,
    description: 'Learn Python syntax, lists, dictionaries, functions, data analysis, files, and automation scripting.',
    color: 'text-emerald-500',
    bgGradient: 'from-emerald-500/20 to-teal-500/10',
    tags: ['python', 'python3', 'data science', 'ai', 'backend'],
    prerequisites: 'None. Beginner friendly.',
    careerPath: 'Data Analyst, AI Engineer, Python Backend Developer',
    lessons: [
      {
        id: 'py-ch-1',
        chapterNumber: 1,
        title: 'Chapter 1: Python Syntax, Variables & Data Types',
        readingTime: '5 min read',
        description: 'Understand clean indentation, print(), numbers, strings, and boolean types in Python 3.',
        explanation: `Python is an interpreted, high-level, general-purpose programming language.
Python's design philosophy emphasizes code readability with its notable use of significant whitespace.`,
        syntaxExample: `# Python Variables
candidate = "Ananya"
score = 88.5
is_selected = True

print(f"Candidate: {candidate} | Score: {score}")`,
        starterCode: `# Python Variables & Basic Calculations
exam_name = "SSC CGL Tier 1"
raw_score = 138.5
cutoff = 137.5

print("=== Python 3 Exam Evaluation ===")
print("Exam:", exam_name)
print("Candidate Marks:", raw_score)
print("Cutoff Score:", cutoff)

if raw_score >= cutoff:
    print("✅ Outcome: QUALIFIED FOR TIER 2 MAINS")
else:
    print("⚠️ Outcome: NOT QUALIFIED")`,
        language: 'python',
      },
      {
        id: 'py-ch-2',
        chapterNumber: 2,
        title: 'Chapter 2: Python Conditionals & Loops (for & while)',
        readingTime: '7 min read',
        description: 'Iterate over ranges, lists, and execute conditional branches with if, elif, and else.',
        explanation: `Python uses \`if\`, \`elif\`, and \`else\` for decision making.
Loops like \`for item in list:\` or \`for i in range(n):\` allow fast batch processing.`,
        syntaxExample: `scores = [142, 110, 155, 98]
for s in scores:
    if s >= 120:
        print(f"High Score: {s}")`,
        starterCode: `# Iterating over recruitment drives in Python
job_openings = {
    "SSC CGL": 17720,
    "IBPS PO": 4455,
    "RRB NTPC": 11558,
    "UPSC CAPF": 506
}

print("=== 2026 Recruitment Openings ===")
for exam, openings in job_openings.items():
    print(f"• {exam}: {openings:,} Vacancies")

total = sum(job_openings.values())
print(f"\\nTotal Openings: {total:,}")`,
        language: 'python',
      },
      {
        id: 'py-ch-3',
        chapterNumber: 3,
        title: 'Chapter 3: Python Functions & Lambda Expressions',
        readingTime: '8 min read',
        description: 'Define functions using def, return multiple values, and write lambda one-liners.',
        explanation: `In Python, a function is defined using the \`def\` keyword.
Functions can take arguments and return values with the \`return\` statement.`,
        syntaxExample: `def evaluate_candidate(written, interview):
    total = written + interview
    return total, total >= 180

score, qualified = evaluate_candidate(150, 42)
print("Total:", score, "Selected:", qualified)`,
        starterCode: `# Python Candidate Eligibility Function
def check_upsc_eligibility(age, qualification, attempts_used):
    print(f"Evaluating candidate: Age {age}, Qualification: {qualification}, Attempts: {attempts_used}")
    if age < 21 or age > 32:
        return "Ineligible (Age must be between 21 and 32)"
    if "Graduate" not in qualification and "Degree" not in qualification:
        return "Ineligible (Must hold Bachelor Degree)"
    if attempts_used >= 6:
        return "Ineligible (Max 6 attempts reached for General Category)"
    return "Eligible for UPSC Civil Services Examination ✅"

result = check_upsc_eligibility(24, "Bachelor Degree (B.Tech)", 1)
print("Result Outcome:", result)`,
        language: 'python',
      },
      {
        id: 'py-ch-4',
        chapterNumber: 4,
        title: 'Chapter 4: Python Dictionaries, Lists & Comprehensions',
        readingTime: '8 min read',
        description: 'Powerful list comprehensions \`[x for x in list if condition]\` and nested dictionaries.',
        explanation: `List comprehensions offer a shorter syntax when you want to create a new list based on the values of an existing list.`,
        syntaxExample: `scores = [65, 82, 45, 90, 74]
passed_scores = [s for s in scores if s >= 70]
print(passed_scores)`,
        starterCode: `# Python List Comprehension Demo
cutoffs = [138.5, 142.0, 98.0, 165.5, 120.0, 154.0]

# Filter scores above 130 using list comprehension
high_cutoffs = [c for c in cutoffs if c >= 130.0]
print("Cutoffs >= 130.0 Marks:", high_cutoffs)

# Compute percentage differences
normalized = [round(c / 200 * 100, 2) for c in high_cutoffs]
print("Normalized Percentages:", normalized)`,
        language: 'python',
      },
      {
        id: 'py-ch-5',
        chapterNumber: 5,
        title: 'Chapter 5: Data Analysis with Pandas & Summary Stats',
        readingTime: '10 min read',
        description: 'Load tabular data, compute mean, median, filter DataFrame columns, and export insights.',
        explanation: `Pandas is Python's premier library for data science and manipulation.`,
        syntaxExample: `import pandas as pd
df = pd.DataFrame({'Exam': ['UPSC', 'SSC'], 'Vacancies': [1056, 17720]})
print(df.describe())`,
        starterCode: `# Python Data Science Simulation
data = {
    'Exam': ['SSC CGL', 'IBPS PO', 'RRB NTPC', 'UPSC CSE', 'ISRO SC'],
    'Vacancies': [17720, 4455, 11558, 1056, 320],
    'Cutoff_Score': [137.5, 54.2, 76.5, 89.5, 142.0]
}

print("=== 2026 Recruitment Statistical Analysis ===")
for i in range(len(data['Exam'])):
    print(f"Exam: {data['Exam'][i]:<12} | Openings: {data['Vacancies'][i]:<6} | Cutoff: {data['Cutoff_Score'][i]}")

avg_vacancies = sum(data['Vacancies']) / len(data['Vacancies'])
print(f"\\nAverage Vacancies per Drive: {avg_vacancies:,.1f}")`,
        language: 'python',
      }
    ],
    quizzes: [
      {
        question: 'How do you insert comments in Python code?',
        options: ['// comment', '/* comment */', '# comment', '<!-- comment -->'],
        correctIndex: 2,
        explanation: 'Python uses the `#` symbol for single-line comments.'
      },
      {
        question: 'Which collection is ordered, changeable, and allows duplicate members in Python?',
        options: ['Set', 'Dictionary', 'List', 'Tuple'],
        correctIndex: 2,
        explanation: 'Lists in Python are ordered and mutable.'
      }
    ]
  },
  {
    id: 'sql',
    title: 'SQL Database & Queries',
    category: 'SQL',
    badge: 'DATA SCIENCE',
    iconName: 'Database',
    level: 'Beginner',
    durationHours: 8,
    lessonsCount: 4,
    description: 'Learn SQL SELECT, WHERE, JOINs, GROUP BY, aggregates, and database tables.',
    color: 'text-purple-500',
    bgGradient: 'from-purple-500/20 to-pink-500/10',
    tags: ['sql', 'database', 'queries', 'mysql', 'postgresql'],
    prerequisites: 'Basic understanding of spreadsheets or tables',
    careerPath: 'Data Analyst, Database Administrator, Backend Developer',
    lessons: [
      {
        id: 'sql-ch-1',
        chapterNumber: 1,
        title: 'Chapter 1: SQL SELECT, WHERE & ORDER BY',
        readingTime: '6 min read',
        description: 'Retrieve candidate records, filter by cutoffs, and sort results ascending or descending.',
        explanation: `SQL (Structured Query Language) manages data in relational database tables.
• \`SELECT column1, column2 FROM TableName;\` specifies which columns to retrieve.
• \`WHERE condition;\` filters rows based on criteria.
• \`ORDER BY column DESC;\` sorts results in descending order.`,
        syntaxExample: `SELECT candidate_name, marks_scored, status
FROM ExamResults
WHERE marks_scored >= 65.0
ORDER BY marks_scored DESC;`,
        starterCode: `-- SQL Query Practice: Fetch Qualified Candidates
SELECT candidate_name, exam_name, marks_scored, cutoff_marks
FROM ExamResults
WHERE marks_scored >= cutoff_marks
ORDER BY marks_scored DESC;`,
        language: 'sql',
      },
      {
        id: 'sql-ch-2',
        chapterNumber: 2,
        title: 'Chapter 2: SQL Aggregate Functions (COUNT, SUM, AVG, MAX, MIN)',
        readingTime: '7 min read',
        description: 'Calculate summary metrics across thousands of recruitment database records.',
        explanation: `SQL aggregate functions perform a calculation on a set of values and return a single value.
• \`COUNT(*)\`: Returns the number of rows.
• \`SUM(column)\`: Computes the total sum of a numeric column.
• \`AVG(column)\`: Computes the average value.
• \`MAX(column)\` and \`MIN(column)\`: Finds highest and lowest values.`,
        syntaxExample: `SELECT COUNT(*) AS total_jobs, SUM(vacancies) AS total_openings, AVG(min_salary_lpa) AS avg_lpa
FROM Jobs;`,
        starterCode: `-- SQL Aggregations on Jobs Database
SELECT 
  COUNT(*) AS total_drives,
  SUM(vacancies) AS total_all_india_openings,
  AVG(min_salary_lpa) AS avg_starting_salary_lpa,
  MAX(vacancies) AS largest_drive_openings
FROM Jobs;`,
        language: 'sql',
      },
      {
        id: 'sql-ch-3',
        chapterNumber: 3,
        title: 'Chapter 3: SQL GROUP BY & HAVING Clauses',
        readingTime: '8 min read',
        description: 'Group recruitment records by category and filter grouped summary statistics.',
        explanation: `The \`GROUP BY\` statement groups rows that have the same values into summary rows.
The \`HAVING\` clause is used to filter groups based on aggregate results (since WHERE cannot be used with aggregate functions).`,
        syntaxExample: `SELECT category, COUNT(*) as post_count, SUM(vacancies) as total_vacancies
FROM Jobs
GROUP BY category
HAVING SUM(vacancies) > 1000;`,
        starterCode: `-- SQL Group By Sector
SELECT 
  category,
  COUNT(*) AS total_posts,
  SUM(vacancies) AS sum_vacancies,
  AVG(min_salary_lpa) AS avg_salary_lpa
FROM Jobs
GROUP BY category;`,
        language: 'sql',
      },
      {
        id: 'sql-ch-4',
        chapterNumber: 4,
        title: 'Chapter 4: SQL Table JOINs (INNER, LEFT, RIGHT)',
        readingTime: '9 min read',
        description: 'Combine related data across multiple tables like Candidates and ExamCenters.',
        explanation: `A JOIN clause is used to combine rows from two or more tables, based on a related column between them.
• \`INNER JOIN\`: Returns records that have matching values in both tables.
• \`LEFT JOIN\`: Returns all records from the left table, and the matched records from the right table.`,
        syntaxExample: `SELECT Candidates.name, ExamResults.marks_scored
FROM Candidates
INNER JOIN ExamResults ON Candidates.id = ExamResults.candidate_id;`,
        starterCode: `-- SQL Join Simulation Query
SELECT 
  j.job_title,
  j.org_name,
  j.vacancies,
  j.min_salary_lpa
FROM Jobs j
WHERE j.vacancies >= 2000
ORDER BY j.vacancies DESC;`,
        language: 'sql',
      }
    ],
    quizzes: [
      {
        question: 'Which SQL statement is used to extract data from a database?',
        options: ['OPEN', 'SELECT', 'GET', 'EXTRACT'],
        correctIndex: 1,
        explanation: '`SELECT` is used to query and fetch records from database tables.'
      }
    ]
  },
  {
    id: 'cpp',
    title: 'C++ & Data Structures (DSA)',
    category: 'C++ / DSA',
    badge: 'GATE & TECH',
    iconName: 'Cpu',
    level: 'Intermediate',
    durationHours: 14,
    lessonsCount: 4,
    description: 'Master C++, pointers, object-oriented programming, and Data Structures & Algorithms.',
    color: 'text-rose-500',
    bgGradient: 'from-rose-500/20 to-red-500/10',
    tags: ['cpp', 'c++', 'dsa', 'algorithms', 'structures'],
    prerequisites: 'Basic math and programming concepts',
    careerPath: 'Software Development Engineer (SDE), System Architect',
    lessons: [
      {
        id: 'cpp-ch-1',
        chapterNumber: 1,
        title: 'Chapter 1: C++ Syntax, Fast I/O & STL Vectors',
        readingTime: '7 min read',
        description: 'Headers, std::cout, vectors, dynamic arrays, and fast algorithmic I/O.',
        explanation: `C++ is a high-performance compiled language widely used in competitive programming and system software.`,
        syntaxExample: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> scores = {75, 88, 92};
    cout << "Top score: " << scores.back() << endl;
    return 0;
}`,
        starterCode: `// C++ Binary Search Algorithm Demo
#include <iostream>
#include <vector>
using namespace std;

int binarySearch(const vector<int>& arr, int target) {
    int low = 0, high = arr.size() - 1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (arr[mid] == target) return mid;
        if (arr[mid] < target) low = mid + 1;
        else high = mid - 1;
    }
    return -1;
}

int main() {
    vector<int> cutoffs = {45, 52, 68, 74, 88, 92, 110};
    int myScore = 74;
    
    int index = binarySearch(cutoffs, myScore);
    if (index != -1) {
        cout << "Score " << myScore << " matches exact Cutoff Rank " << index + 1 << endl;
    }
    return 0;
}`,
        language: 'cpp',
      },
      {
        id: 'cpp-ch-2',
        chapterNumber: 2,
        title: 'Chapter 2: C++ Pointers, References & Dynamic Memory',
        readingTime: '8 min read',
        description: 'Understand memory addresses with & and dereference with *.',
        explanation: `Pointers are variables that store the memory address of another variable.`,
        syntaxExample: `int val = 100;
int* ptr = &val;
cout << "Address: " << ptr << " Value: " << *ptr << endl;`,
        starterCode: `// C++ Pointer Demonstration
#include <iostream>
using namespace std;

int main() {
    int cutoffScore = 138;
    int* ptr = &cutoffScore;

    cout << "Value of Cutoff: " << cutoffScore << endl;
    cout << "Memory Address: " << ptr << endl;
    cout << "Dereferenced Value: " << *ptr << endl;
    return 0;
}`,
        language: 'cpp',
      },
      {
        id: 'cpp-ch-3',
        chapterNumber: 3,
        title: 'Chapter 3: C++ Object-Oriented Programming (OOP)',
        readingTime: '9 min read',
        description: 'Classes, constructors, encapsulation, inheritance, and polymorphism in C++.',
        explanation: `OOP organizes code into reusable blueprints called Classes containing attributes and methods.`,
        syntaxExample: `class JobCard {
public:
    string title;
    int vacancies;
    JobCard(string t, int v) : title(t), vacancies(v) {}
};`,
        starterCode: `// C++ Class Demo
#include <iostream>
#include <string>
using namespace std;

class Candidate {
private:
    string name;
    double score;

public:
    Candidate(string n, double s) : name(n), score(s) {}

    void display() {
        cout << "Candidate: " << name << " | Score: " << score << endl;
    }
};

int main() {
    Candidate c1("Rahul Kumar", 184.5);
    c1.display();
    return 0;
}`,
        language: 'cpp',
      },
      {
        id: 'cpp-ch-4',
        chapterNumber: 4,
        title: 'Chapter 4: DSA Time Complexity & Standard Algorithms',
        readingTime: '10 min read',
        description: 'Big O notation (O(1), O(log N), O(N)), sorting, and hash map lookups.',
        explanation: `Time complexity quantifies the amount of time taken by an algorithm to run as a function of the length of the input.`,
        syntaxExample: `// Binary Search O(log N)
// Hash Map Lookup O(1) average`,
        starterCode: `// Big-O Benchmark Demo
#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    vector<int> vacancies = {17720, 1056, 4455, 11558, 506};
    
    // Sort in O(N log N)
    sort(vacancies.begin(), vacancies.end());
    
    cout << "Sorted Vacancies:" << endl;
    for(int v : vacancies) {
        cout << v << " ";
    }
    cout << endl;
    return 0;
}`,
        language: 'cpp',
      }
    ],
    quizzes: [
      {
        question: 'What is the time complexity of Binary Search in a sorted array?',
        options: ['O(N)', 'O(N^2)', 'O(log N)', 'O(1)'],
        correctIndex: 2,
        explanation: 'Binary Search halves the search space each step, achieving O(log N) time.'
      }
    ]
  },
  {
    id: 'java',
    title: 'Java Enterprise & Android',
    category: 'Backend & App',
    badge: 'ENTERPRISE',
    iconName: 'Code',
    level: 'Intermediate',
    durationHours: 12,
    lessonsCount: 4,
    description: 'Learn Java OOPs, Classes, Inheritance, Collections Framework, and Enterprise backend dev.',
    color: 'text-amber-600',
    bgGradient: 'from-amber-600/20 to-orange-500/10',
    tags: ['java', 'oops', 'backend', 'android', 'spring'],
    prerequisites: 'Basic programming fundamentals',
    careerPath: 'Java Enterprise Developer, Android App Engineer',
    lessons: [
      {
        id: 'java-ch-1',
        chapterNumber: 1,
        title: 'Chapter 1: Java Classes, Objects & JVM Entry Point',
        readingTime: '6 min read',
        description: 'Understand public static void main, JVM, Classes, and Methods.',
        explanation: 'Java is an object-oriented, class-based language engineered to write once, run anywhere.',
        syntaxExample: `public class Main {
  public static void main(String[] args) {
    System.out.println("Hello W3 Java!");
  }
}`,
        starterCode: `// Java OOPs Candidate Profile Demo
public class Candidate {
    private String name;
    private double score;

    public Candidate(String name, double score) {
        this.name = name;
        this.score = score;
    }

    public void displayStatus() {
        System.out.println("Candidate: " + name + " | Score: " + score);
        if (score >= 70.0) {
            System.out.println("Status: Selected for Final Round ✅");
        } else {
            System.out.println("Status: Waitlisted ⚠️");
        }
    }

    public static void main(String[] args) {
        Candidate c1 = new Candidate("Vikram Singh", 82.5);
        c1.displayStatus();
    }
}`,
        language: 'java',
      },
      {
        id: 'java-ch-2',
        chapterNumber: 2,
        title: 'Chapter 2: Java Inheritance & Polymorphism',
        readingTime: '8 min read',
        description: 'Extend base classes with extends keyword, method overriding @Override.',
        explanation: 'Inheritance allows a child class to inherit fields and methods from a parent class.',
        syntaxExample: `class Job {
  String title = "Govt Post";
}
class SSCJob extends Job {
  int vacancies = 17720;
}`,
        starterCode: `// Java Inheritance Demo
class JobOpening {
    protected String orgName;
    
    public JobOpening(String org) {
        this.orgName = org;
    }
}

class SSCJob extends JobOpening {
    private int vacancies;

    public SSCJob(String org, int vac) {
        super(org);
        this.vacancies = vac;
    }

    public void printDetails() {
        System.out.println("Organization: " + orgName + " | Openings: " + vacancies);
    }
}

public class Main {
    public static void main(String[] args) {
        SSCJob ssc = new SSCJob("Staff Selection Commission", 17720);
        ssc.printDetails();
    }
}`,
        language: 'java',
      },
      {
        id: 'java-ch-3',
        chapterNumber: 3,
        title: 'Chapter 3: Java Collections Framework (ArrayList, HashMap)',
        readingTime: '8 min read',
        description: 'Store dynamic collections with ArrayList and key-value pairs with HashMap.',
        explanation: 'The Collections framework provides pre-built data structure classes.',
        syntaxExample: `ArrayList<String> jobs = new ArrayList<>();
jobs.add("UPSC CSE");
jobs.add("SSC CGL");`,
        starterCode: `import java.util.HashMap;
import java.util.Map;

public class JobCatalog {
    public static void main(String[] args) {
        Map<String, Integer> vacancies = new HashMap<>();
        vacancies.put("SSC CGL", 17720);
        vacancies.put("IBPS PO", 4455);
        vacancies.put("RRB NTPC", 11558);

        for (Map.Entry<String, Integer> entry : vacancies.entrySet()) {
            System.out.println("Exam: " + entry.getKey() + " -> " + entry.getValue() + " posts");
        }
    }
}`,
        language: 'java',
      },
      {
        id: 'java-ch-4',
        chapterNumber: 4,
        title: 'Chapter 4: Java Exception Handling (try-catch-finally)',
        readingTime: '7 min read',
        description: 'Safely handle runtime errors with try, catch, and custom exceptions.',
        explanation: 'Exception handling ensures your Java applications do not crash unexpectedly.',
        syntaxExample: `try {
  int result = 100 / 0;
} catch (ArithmeticException e) {
  System.out.println("Error handled: " + e.getMessage());
}`,
        starterCode: `public class ErrorDemo {
    public static void main(String[] args) {
        try {
            System.out.println("Validating candidate credentials...");
            int candidateAge = 19;
            if (candidateAge < 21) {
                throw new IllegalArgumentException("Minimum age for UPSC is 21 years!");
            }
        } catch (IllegalArgumentException ex) {
            System.out.println("Validation Notice: " + ex.getMessage());
        } finally {
            System.out.println("Evaluation completed.");
        }
    }
}`,
        language: 'java',
      }
    ],
    quizzes: [
      {
        question: 'Which method is the starting execution point of a Java program?',
        options: ['start()', 'main()', 'run()', 'init()'],
        correctIndex: 1,
        explanation: '`public static void main(String[] args)` is the entry point for standalone Java applications.'
      }
    ]
  },
  {
    id: 'react',
    title: 'React.js & Web UI Framework',
    category: 'JavaScript',
    badge: 'HIGH DEMAND',
    iconName: 'Zap',
    level: 'Intermediate',
    durationHours: 10,
    lessonsCount: 4,
    description: 'Build modern user interfaces with JSX, Components, State, Hooks (useState, useEffect), and Props.',
    color: 'text-cyan-500',
    bgGradient: 'from-cyan-500/20 to-blue-500/10',
    tags: ['react', 'jsx', 'frontend', 'ui', 'components'],
    prerequisites: 'JavaScript ES6+',
    careerPath: 'Frontend React Engineer, Web Application Developer',
    lessons: [
      {
        id: 'react-ch-1',
        chapterNumber: 1,
        title: 'Chapter 1: React JSX, Components & Props',
        readingTime: '7 min read',
        description: 'Understand how React components return declarative JSX and accept dynamic props.',
        explanation: 'React is a component-based library for building interactive user interfaces.',
        syntaxExample: `function JobBadge({ title, count }) {
  return <div className="badge">{title}: {count}</div>;
}`,
        starterCode: `<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: sans-serif; padding: 20px; background: #0f172a; color: white; }
    .card { background: #1e293b; padding: 24px; border-radius: 16px; border: 1px solid #38bdf8; max-width: 380px; }
    button { background: #38bdf8; color: #0f172a; padding: 10px 16px; font-weight: bold; border: none; border-radius: 8px; cursor: pointer; }
  </style>
</head>
<body>
  <div class="card">
    <h2>React Job Bookmark Counter</h2>
    <p>Saved Jobs in Portal: <strong id="val">0</strong></p>
    <button onclick="let v = document.getElementById('val'); v.innerText = parseInt(v.innerText) + 1;">
      + Bookmark Job
    </button>
  </div>
</body>
</html>`,
        language: 'html',
      },
      {
        id: 'react-ch-2',
        chapterNumber: 2,
        title: 'Chapter 2: React State with useState Hook',
        readingTime: '8 min read',
        description: 'Declare reactive states with const [count, setCount] = useState(0).',
        explanation: 'useState lets you add state variables to functional components.',
        syntaxExample: `const [filter, setFilter] = useState('All');`,
        starterCode: `<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: system-ui, sans-serif; padding: 20px; background: #f8fafc; color: #0f172a; }
    .pill { display: inline-block; padding: 8px 16px; background: #1e3a8a; color: white; border-radius: 20px; font-weight: bold; font-size: 13px; }
  </style>
</head>
<body>
  <div class="pill">React State Active</div>
  <p>React state enables seamless re-renders when data updates.</p>
</body>
</html>`,
        language: 'html',
      },
      {
        id: 'react-ch-3',
        chapterNumber: 3,
        title: 'Chapter 3: React Side Effects with useEffect',
        readingTime: '8 min read',
        description: 'Fetch data and synchronize with external APIs using useEffect.',
        explanation: 'useEffect lets you perform side effects in functional components.',
        syntaxExample: `useEffect(() => {
  fetchJobs();
}, []);`,
        starterCode: `// React useEffect Simulation
console.log("Component Mounted -> Fetching Live Jobs from /api/jobs");
console.log("Data Received: 12 Active Jobs loaded into React state");`,
        language: 'javascript',
      },
      {
        id: 'react-ch-4',
        chapterNumber: 4,
        title: 'Chapter 4: React Lists & Keys (.map rendering)',
        readingTime: '7 min read',
        description: 'Render dynamic list arrays into UI components with unique key props.',
        explanation: 'Keys help React identify which items have changed, are added, or are removed.',
        syntaxExample: `{jobs.map(job => (
  <JobCard key={job.id} job={job} />
))}`,
        starterCode: `// Rendering list in React
const jobList = ["SSC CGL", "IBPS PO", "UPSC CSE"];
const listItems = jobList.map((job, index) => \`\${index + 1}. \${job}\`);
console.log("Rendered List Items:", listItems);`,
        language: 'javascript',
      }
    ],
    quizzes: [
      {
        question: 'Which Hook is used to handle state in React functional components?',
        options: ['useContext', 'useState', 'useEffect', 'useReducer'],
        correctIndex: 1,
        explanation: '`useState` allows functional components to declare and update local reactive state.'
      }
    ]
  },
  {
    id: 'git',
    title: 'Git & GitHub Version Control',
    category: 'DevOps & Tools',
    badge: 'ESSENTIAL',
    iconName: 'Terminal',
    level: 'Beginner',
    durationHours: 5,
    lessonsCount: 3,
    description: 'Master Git commits, branching, merging, pull requests, remotes, and code hosting on GitHub.',
    color: 'text-orange-600',
    bgGradient: 'from-orange-600/20 to-red-500/10',
    tags: ['git', 'github', 'version control', 'commits', 'devops'],
    prerequisites: 'None',
    careerPath: 'DevOps Engineer, All Software Developers',
    lessons: [
      {
        id: 'git-ch-1',
        chapterNumber: 1,
        title: 'Chapter 1: Essential Git Commands (init, add, commit)',
        readingTime: '5 min read',
        description: 'git init, status, add, commit, push, pull, and branch management.',
        explanation: 'Git tracks changes in your source code history, enabling team collaboration without overwriting work.',
        syntaxExample: `# Basic Git Commands
git init
git add .
git commit -m "Initial commit for recruitment app"
git push origin main`,
        starterCode: `# Simulated Git Terminal Logs
$ git init
Initialized empty Git repository in /careermid/.git/

$ git status
On branch main
Changes to be committed:
  (use "git restore --staged <file>..." to unstage)
	new file:   src/App.tsx
	new file:   src/components/W3CoursesView.tsx

$ git commit -m "feat: add W3 courses chapter-wise learning"
[main (root-commit) 82a51ea] feat: add W3 courses chapter-wise learning
 2 files changed, 850 insertions(+)`,
        language: 'python',
      },
      {
        id: 'git-ch-2',
        chapterNumber: 2,
        title: 'Chapter 2: Git Branches, Checkout & Merging',
        readingTime: '6 min read',
        description: 'Create feature branches with git checkout -b, merge back to main, and resolve conflicts.',
        explanation: 'Branching allows developers to diverge from the main line of development and work on features in isolation.',
        syntaxExample: `git checkout -b feature-dark-mode
git commit -m "Add dark theme"
git checkout main
git merge feature-dark-mode`,
        starterCode: `# Git Branching Workflow Demo
$ git branch
* main

$ git checkout -b feature/infinite-jobs
Switched to a new branch 'feature/infinite-jobs'

$ git add .
$ git commit -m "feat: add infinite jobs scrolling"
[feature/infinite-jobs a1b2c3d] feat: add infinite jobs scrolling
 1 file changed, 140 insertions(+)`,
        language: 'python',
      },
      {
        id: 'git-ch-3',
        chapterNumber: 3,
        title: 'Chapter 3: GitHub Remotes, Push, Pull & Pull Requests',
        readingTime: '7 min read',
        description: 'Connect local Git repositories to GitHub cloud remotes and create collaborative Pull Requests.',
        explanation: 'GitHub is a cloud platform for version control and collaborative code review.',
        syntaxExample: `git remote add origin https://github.com/user/repo.git
git push -u origin main`,
        starterCode: `# GitHub Remote Push Simulation
$ git remote -v
origin  https://github.com/careermid/recruitment-portal.git (fetch)
origin  https://github.com/careermid/recruitment-portal.git (push)

$ git push origin main
To https://github.com/careermid/recruitment-portal.git
 * [new branch]      main -> main
Branch 'main' set up to track remote branch 'main' from 'origin'.`,
        language: 'python',
      }
    ],
    quizzes: [
      {
        question: 'Which command stages all modified files for the next commit in Git?',
        options: ['git stage', 'git save', 'git add .', 'git push'],
        correctIndex: 2,
        explanation: '`git add .` adds all modified and untracked files in the current directory to the staging area.'
      }
    ]
  }
];

export const SQL_MOCK_DATABASE = {
  Jobs: [
    { id: 101, job_title: 'Assistant Section Officer', org_name: 'SSC CGL', category: 'Govt', vacancies: 17720, min_salary_lpa: 8.5 },
    { id: 102, job_title: 'Civil Services Officer (IAS/IPS)', org_name: 'UPSC CSE', category: 'Govt', vacancies: 1056, min_salary_lpa: 12.0 },
    { id: 103, job_title: 'Probationary Officer (PO)', org_name: 'IBPS PO', category: 'Govt', vacancies: 4455, min_salary_lpa: 7.2 },
    { id: 104, job_title: 'Junior Engineer (Civil)', org_name: 'RRB Railways', category: 'Govt', vacancies: 7951, min_salary_lpa: 6.5 },
    { id: 105, job_title: 'Full Stack Tech Lead', org_name: 'Tata Consultancy Services', category: 'Private', vacancies: 1200, min_salary_lpa: 14.5 },
  ],
  ExamResults: [
    { candidate_name: 'Rahul Kumar', exam_name: 'UPSC CSE 2026', marks_scored: 184.5, cutoff_marks: 172.0, status: 'QUALIFIED' },
    { candidate_name: 'Priya Sharma', exam_name: 'SSC CGL Tier 1', marks_scored: 142.0, cutoff_marks: 138.5, status: 'QUALIFIED' },
    { candidate_name: 'Amit Patel', exam_name: 'IBPS PO Prelims', marks_scored: 51.0, cutoff_marks: 54.25, status: 'NOT QUALIFIED' },
    { candidate_name: 'Sneha Verma', exam_name: 'RRB NTPC CBT 2', marks_scored: 88.0, cutoff_marks: 76.5, status: 'QUALIFIED' },
  ]
};
