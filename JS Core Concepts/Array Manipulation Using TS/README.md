# JavaScript/TypeScript Interview Preparation Guide

## 1. Array Generation & Random Data

### Generating Random Numbers
```typescript
// Generate 500 random numbers from 0 to 99
const randomNumbers: number[] = Array.from({ length: 500 }, () => 
  Math.floor(Math.random() * 100)
); 
console.log(randomNumbers);
```

**Key Concepts:**
- `Array.from()` creates arrays from array-like objects
- `Math.random()` generates numbers between 0 (inclusive) and 1 (exclusive)
- `Math.floor()` rounds down to nearest integer

### Generating Random Strings
```typescript
function randomString(length: number): string {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
  return Array.from({ length }, () => 
    chars[Math.floor(Math.random() * chars.length)]
  ).join("");
}

// Generate 500 random strings of length 6
const randomStrings = Array.from({ length: 500 }, () => randomString(6)); 
console.log(randomStrings);
```

**Key Concepts:**
- String indexing for character selection
- Array methods chaining (`Array.from().join()`)
- Function composition and reusability

### Generating Random Objects
```typescript
type User = { id: number; name: string; age: number };

const users: User[] = Array.from({ length: 500 }, (_, i) => ({
  id: i + 1,
  name: `User${Math.floor(Math.random() * 1000)}`,
  age: Math.floor(Math.random() * 60) + 18 // age between 18-77
}));
console.log(users);
```

**Key Concepts:**
- TypeScript type definitions
- Object literal syntax
- Template literals for string interpolation
- Range-based random number generation

## 2. Character Generation & String Manipulation

### Single Character Generation
```typescript
function generateRandomCharacter(): string {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    return chars[Math.floor(Math.random() * chars.length)].toLowerCase();
}

// Generate 300 random characters
const randomCharacters = Array.from({ length: 300 }, generateRandomCharacter);
console.log(randomCharacters);
```

**Key Concepts:**
- Function naming and purpose clarity
- String methods (`toLowerCase()`)
- Consistent function signature

## 3. Array Filtering & Data Processing

### Filtering Even Numbers
```typescript
let randomNumbers: number[] = Array.from({length: 500}, () => 
  Math.floor(Math.random() * 1000)
);

let evenNumbers: number[] = randomNumbers.filter((rn) => rn % 2 == 0);
console.log(evenNumbers);
```

**Key Concepts:**
- Array `filter()` method
- Modulo operator for even/odd checking
- Arrow function syntax

## 4. Duplicate Removal Techniques

### Method 1: Using Set
```typescript
let uniqueNumbers: number[] = [...new Set(evenNumbers)];
console.log(uniqueNumbers);
```

### Method 2: Using indexOf Filter
```typescript
let uniqueWithFilter: number[] = evenNumbers.filter((value, index, self) => 
  self.indexOf(value) === index
);
console.log(uniqueWithFilter);
```

**Deep Dive: How `indexOf` Duplicate Removal Works**

Parameters explained:
- `value` → the current element being processed
- `index` → the current index in the array
- `self` → reference to the array being filtered (evenNumbers)

**Logic:**
- `self.indexOf(value)` → finds the **first** index where that value appears
- If `index === self.indexOf(value)` → this is the first occurrence → **keep it**
- If `index > self.indexOf(value)` → this is a duplicate → **filter it out**

**Example:**
```typescript
// Array: [2, 4, 2, 6, 4, 8]
// Index: [0, 1, 2, 3, 4, 5]

// For value=2 at index=0: indexOf(2)=0, 0===0 ✓ (keep)
// For value=2 at index=2: indexOf(2)=0, 2!==0 ✗ (remove)
// Result: [2, 4, 6, 8]
```

## 5. Date & Time Calculations

### Countdown to New Year
```typescript
function getTimeUntilNewYear(): {
  days: number, 
  hours: number, 
  minutes: number, 
  seconds: number
} {
  const currentDate = new Date();
  const nextYear = currentDate.getFullYear() + 1;
  const nextNewYearDate = new Date(nextYear, 0, 1); // January 1st
  
  // Difference in milliseconds
  const diffMs = nextNewYearDate.getTime() - currentDate.getTime();
  
  // Convert milliseconds to time units
  const seconds = Math.floor((diffMs / 1000) % 60);
  const minutes = Math.floor((diffMs / (1000 * 60)) % 60);
  const hours = Math.floor((diffMs / (1000 * 60 * 60)) % 24);
  const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  
  return { days, hours, minutes, seconds };
}

// Usage
const timeLeft = getTimeUntilNewYear();
console.log(
  `Time until New Year: ${timeLeft.days}d ${timeLeft.hours}h ${timeLeft.minutes}m ${timeLeft.seconds}s`
);
```

**Key Concepts:**
- Date object manipulation
- Time unit conversions
- Modulo operator for remainder calculations
- Object destructuring in return types

## 6. Common Interview Topics Covered

### Array Methods
- `Array.from()` - Creating arrays from iterables
- `filter()` - Selecting elements based on conditions  
- `map()` - Transforming array elements
- Spread operator `...` - Array/object expansion

### Mathematical Operations
- `Math.random()` - Random number generation
- `Math.floor()` - Rounding down
- Modulo `%` - Remainder operations
- Range calculations

### String Operations
- Template literals `` `${}` ``
- String indexing and character selection
- `join()` - Array to string conversion
- `toLowerCase()` - Case conversion

### TypeScript Features
- Type annotations
- Interface/type definitions
- Function return type specifications
- Generic types

### Date/Time Handling
- Date constructor variations
- Time calculations and conversions
- Millisecond to time unit transformation

## 7. Performance Considerations

### Set vs indexOf for Duplicates
- **Set method**: O(n) time complexity, better for large datasets
- **indexOf method**: O(n²) time complexity, less efficient for large arrays

### Memory Usage
- `Array.from()` creates new arrays, consider memory implications
- Large random data generation should be done thoughtfully

## 8. Best Practices Demonstrated

1. **Function Naming**: Clear, descriptive function names
2. **Type Safety**: Using TypeScript for better code reliability
3. **Modular Code**: Breaking complex operations into smaller functions
4. **Consistent Formatting**: Proper indentation and spacing
5. **Commenting**: Explaining complex logic and calculations

## 9. Common Interview Questions

1. **"Explain different ways to remove duplicates from an array"**
   - Show both Set and indexOf methods, explain trade-offs

2. **"How do you generate random data for testing?"**
   - Demonstrate various random generation techniques

3. **"Calculate time differences in JavaScript"**
   - Show Date manipulation and time unit conversions

4. **"What's the difference between `==` and `===`?"**
   - Explain type coercion vs strict equality (shown in modulo check)

5. **"Explain array methods and their use cases"**
   - Demonstrate filter, map, Array.from with practical examples