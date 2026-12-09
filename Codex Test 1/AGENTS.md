# ToDo project instructions

## File responsibilities

- `index.html` holds semantic markup, labels, and task templates.
- `style.css` holds layout, colors, and responsive styles.
- `app.js` holds event handlers and task behavior. Use vanilla JavaScript and browser APIs.
- Keep the app dependency-free and runnable without a build step.

## Coding conventions

- Use two-space indentation and descriptive names. Comment code where the reason for a choice needs explaining.
- Use native controls, visible focus, and accessible labels for new interactions.
- Insert task titles with `textContent` so they are rendered as plain text.

## Local verification

- Serve the project with `python -m http.server 8000 --bind 127.0.0.1` and open `http://localhost:8000/`.
- After UI changes, check that you can add, complete, and delete a task.

<!-- postman-cli:installation:start -->
Postman CLI is installed on this device, and can be used for API Engineering work.
<!-- postman-cli:installation:end -->
