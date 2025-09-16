# TypeScript Project Configuration & Module System

## 1. `tsconfig.json`

- It’s a config file that tells the **TypeScript compiler (`tsc`)** how to compile your project.  
- Instead of passing options every time you run `tsc`, you store them here.

### Example important options for production:
- `"target": "ES2019"` → Compiles TypeScript into a specific JS version.  
- `"module": "CommonJS"` → Which module system to use (Node.js uses CommonJS, modern apps may use ESNext).  
- `"strict": true` → Enables all strict checks (best practice).  
- `"outDir": "./dist"` → Puts compiled JS in a separate folder.  
- `"noImplicitAny": true` → Prevents untyped variables.  
- `"esModuleInterop": true` → Allows default imports from CommonJS libs.  

👉 Think of `tsconfig.json` as a **compiler settings file** for your project.  

---

## 2. Module Systems

- **CommonJS**: Used in Node.js (`require`, `module.exports`). Loads synchronously.  
- **ES Modules (ESM)**: Modern JS standard (`import`, `export`). Supports tree-shaking and async loading.  
- **AMD (Asynchronous Module Definition)**: Older, browser-based system using `define()`. Rare today.  

TypeScript lets you pick one with `"module"` in `tsconfig.json`.

👉 In **Node.js**, you’ll usually use **CommonJS** (older) or **ES Modules** (modern).  
👉 In the **browser**, ES Modules is the standard.  

---

## 3. Declaration Files (`.d.ts`)

- `.d.ts` files don’t contain code, only **types**.  
- They help TypeScript understand libraries written in JavaScript.  

### Example:
- `lodash` is JS-only, but if you install `@types/lodash`, you get `.d.ts` files so TS knows function signatures.  
- You can also write your own `.d.ts` files if you have a plain JS file in your project.  

👉 They act like a **dictionary of types** for JS libraries so TS can check them.  

---

## ✅ In short:
- **`tsconfig.json`** = tells TS how to compile.  
- **Module systems** = different ways JS handles imports/exports.  
- **`.d.ts` files** = provide type info for JS code so TS can check it.  
