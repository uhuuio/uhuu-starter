# Uhuu Starter Examples

Welcome to the **Uhuu Starter Examples** repository! This repository provides a set of starter examples for building and running Uhuu templates using `React`, `Vite`, and `Lerna`.

## Installation

To get started with a specific example, you can quickly clone and set up an example template using the following command:

```bash
npm create uhuu-starter@latest -- --example direct-mail
```

Replace `direct-mail` with the name of any other example to set up that template.

## Structure and Setup

Each example template in the `examples` folder is managed as an individual package using `Vite`, allowing you to run, build, and test each example independently.

### Getting Started

To begin working with these examples, install the required dependencies and start the development server for a specific template.

**Install Dependencies**:
```bash
npm install
```

#### Run Examples

```bash
# Start a specific template in development mode
npm run dev [template-name]

# Build a specific template for production
npm run build [template-name]
```

**Example Commands**

```bash
# Run the basic-paged template in development mode
npm run dev basic-paged

# Build the basic-paged template for production
npm run build basic-paged
```

### Notes

- **Development Mode**: Launches the selected template over HTTPS with hot-reloading. To work in the Uhuu Editor, connect it to the dev server URL (for example `https://localhost:5173`).
- **Build**: Compiles the selected template and packages it as `dist/uhuu.zip` for upload.

Explore the examples to get started with building Uhuu templates!
