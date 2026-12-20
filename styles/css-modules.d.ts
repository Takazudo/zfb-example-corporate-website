// Ambient type for CSS Modules. zfb resolves `*.module.css` default imports
// to a build-time `{ originalName: scopedName }` object; this declaration
// just makes the TypeScript compiler accept the import.
declare module "*.module.css" {
  const classes: Readonly<Record<string, string>>;
  export default classes;
}

// TypeScript 7 requires a declaration for side-effect CSS imports such as
// `import "../styles/global.css"` in layouts/default.tsx.
declare module "*.css";
