# 🧠 MCP Server

A lightweight **Model Context Protocol (MCP)** server built with Node.js.  
It provides modular, SDK-based tools for document reading and summarization — ready for integration into AI systems or MCP-compatible clients.

---

## 🚀 Overview

This server demonstrates how to implement an MCP-compatible architecture with custom tools.  
Currently, it includes:
- `readDocument` – Reads and returns text from files.
- `summarizeText` – Produces a short summary of any given text input.

---

## 🧩 System Architecture

### Core Components
| File | Description |
|------|--------------|
| `index.js` | Initializes the MCP server and registers tools. |
| `src/tools/readDocument.js` | Tool for reading and returning file contents. |
| `src/tools/summarizeText.js` | Tool for summarizing text. |
| `package.json` | Defines dependencies and scripts. |

### Data Flow
1. A client sends a request through the MCP protocol.
2. The server routes it to the specified tool.
3. The tool processes the input and returns a structured JSON response.

---

## 📁 Project Structure
mcp-server/
├── node_modules/
├── src/
│ ├── tools/
│ │ ├── readDocument.js
│ │ ├── summarizeText.js
│ ├── index.js
├── package.json
└── README.md

---

## ⚙️ Setup & Installation

### Prerequisites
- Node.js **v18+**
- npm (Node Package Manager)

### Installation Steps
```bash
git clone <your-repo-url>
cd mcp-server
npm install
If the MCP SDK doesn’t install properly:
npm install @modelcontextprotocol/sdk --registry=https://registry.npmjs.org
🧾 Environment Variables
Currently, no environment variables are required.
Future versions may include .env support for API keys and config options.
▶️ Running the Server
Start the server with:
npm start
You should see output similar to:
✅ MCP Server is running and tools are registered.
🛠️ Tools & Functionalities
1. readDocument
Purpose: Reads a text file and returns its contents.
Input:
{
  "path": "path/to/text/file.txt"
}
Output:
{
  "success": true,
  "content": "Full file contents here..."
}
2. summarizeText
Purpose: Summarizes an input text into a concise version.
Input:
{
  "text": "This is the text to summarize."
}
Output:
{
  "summary": "A brief version of the input text."
}
🔁 Socket Event Flow
The client sends a tool:execute event.
The server identifies and executes the relevant tool.
The tool returns structured data with a success flag, result, and optional message.
🧰 Error Handling
Each tool validates inputs before execution.
If validation fails, an error message is returned instead of crashing the process.
Example:

{
  "success": false,
  "error": "Invalid or missing input."
}
🪵 Logging
Basic logs appear in the console:
Tool execution status
Errors and stack traces
MCP server startup confirmation
Optional future integration: Winston or Pino for structured logs.
🧱 Future Enhancements
Add analyzeTool for text sentiment detection
Add translateText and extractKeywords tools
Introduce persistent logging
Include environment-based configuration
🩻 Troubleshooting
Problem: MCP SDK not found
Solution:
npm install @modelcontextprotocol/sdk --registry=https://registry.npmjs.org
Problem: Server doesn’t start
Solution:
Ensure Node.js ≥ 18 and correct folder structure:
src/index.js
src/tools/readDocument.js
src/tools/summarizeText.js
🧑‍💻 Author
Tejiri Okah
Built with ❤️ using Node.js and the MCP SDK.
