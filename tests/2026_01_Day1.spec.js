import { test, expect } from "@playwright/test";
const path = require('path');
import fs from "fs";

test('Read JSON Data', async () => {

    // =====================================================
    // 🔹 fs Module
    // =====================================================
    // fs = File System module
    // Used to:
    //
    // ✅ Read files
    // ✅ Write files
    // ✅ Update files
    // ✅ Delete files


    // =====================================================
    // 🔹 path Module
    // =====================================================
    // Used for handling file/folder paths

    // path.join()
    // → Creates OS-independent file path


    // =====================================================
    // 🔹 Build Absolute File Path
    // =====================================================

    // __dirname
    // → Current folder path

    // ../
    // → Move one folder back

    const filePath = path.join(
        __dirname,
        '../testdata1/loginData.json'
    );


    // =====================================================
    // 🔹 Read JSON File
    // =====================================================

    // fs.readFileSync()
    // → Reads file synchronously

    // 'utf-8'
    // → Converts file data into readable text

    const rawData = fs.readFileSync(
        filePath,
        'utf-8'
    );


    // =====================================================
    // 🔹 Convert JSON String into JavaScript Object
    // =====================================================

    // JSON.parse()
    // → Converts JSON string into JavaScript object/array

    const loginData = JSON.parse(rawData);


    // =====================================================
    // 🔹 Print Data
    // =====================================================

    console.log(loginData);


    // =====================================================
    // 🔹 Example JSON File
    // =====================================================

    /*
    
    [
        {
            "username": "Admin",
            "password": "admin123"
        },
        {
            "username": "Admin1",
            "password": "admin1234"
        }
    ]
    
    */


    // =====================================================
    // 🔥 IMPORTANT THEORY POINTS
    // =====================================================

    // ✅ fs
    // → Node.js built-in File System module

    // ✅ path
    // → Used for handling file paths safely

    // ✅ __dirname
    // → Current directory path

    // ✅ path.join()
    // → Creates platform-independent path

    // ✅ readFileSync()
    // → Reads file synchronously

    // ✅ utf-8
    // → Converts buffer data into readable text

    // ✅ JSON.parse()
    // → Converts JSON string into JavaScript object


    // =====================================================
    // 🔹 Why Use path.join() ?
    // =====================================================

    // ❌ Avoid hardcoded absolute paths

    // ✔ path.join() works across:
    //    ✔ Windows
    //    ✔ Mac
    //    ✔ Linux


    // =====================================================
    // 🔹 Flow of Execution
    // =====================================================

    // Step 1:
    // Read JSON file as STRING

    // Step 2:
    // Convert STRING → JavaScript Object

    // Step 3:
    // Use data in automation tests


    // =====================================================
    // 🔥 Best Practices
    // =====================================================

    // ✅ Keep test data separate from scripts

    // ✅ Use JSON for reusable data

    // ✅ Use path.join() instead of hardcoded path

    // ✅ Handle invalid JSON carefully


    // =====================================================
    // 🧠 Interview One-Liners
    // =====================================================

    // “fs module is used to read and write files in Node.js.”

    // “JSON.parse() converts JSON string into JavaScript object.”

    // “utf-8 encoding converts file data into readable text.”

    // “path.join() creates OS-independent file paths.”
});