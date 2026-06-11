
import readline from "readline";
let userName = "";
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

console.log("🤖 CODSOFT AI Chatbot");
console.log("Type 'exit' to quit\n");

function randomChoice<T>(items: T[]): T {
  return items[Math.floor(Math.random() * items.length)]!;
}

function parseMathExpression(message: string): string | null {
  const mathMatch = message.match(/(-?\d+(?:\.\d+)?)\s*([+\-*/])\s*(-?\d+(?:\.\d+)?)/);
  if (!mathMatch) {
    return null;
  }

  const num1 = Number(mathMatch[1]);
  const operator = mathMatch[2];
  const num2 = Number(mathMatch[3]);

  if (Number.isNaN(num1) || Number.isNaN(num2)) {
    return null;
  }

  switch (operator) {
    case "+":
      return `Answer: ${num1 + num2}`;
    case "-":
      return `Answer: ${num1 - num2}`;
    case "*":
      return `Answer: ${num1 * num2}`;
    case "/":
      return num2 === 0 ? "I can't divide by zero." : `Answer: ${num1 / num2}`;
    default:
      return null;
  }
}

function getResponse(message: string): string {
  const trimmed = message.trim();
  const msg = trimmed.toLowerCase();

  if (!msg) {
    return "Please say something so I can help.";
  }

  const mathResponse = parseMathExpression(msg);
  if (mathResponse) {
    return mathResponse;
  }

  if (msg.startsWith("my name is ") || msg.startsWith("i am ") || msg.startsWith("im ")) {
    const name = trimmed.replace(/^(my name is |i am |im )/i, "").trim();
    if (!name) {
      return "I didn't catch your name. Try saying: my name is <your name>.";
    }

    userName = name;
    return `Nice to meet you, ${userName}!`;
  }

  if (msg.includes("who am i") || msg.includes("what is my name")) {
    return userName
      ? `You are ${userName}.`
      : "I don't know your name yet. Tell me by saying 'my name is ...'.";
  }

  if (/(hello|hi|hey|good morning|good evening)/.test(msg)) {
    const greetings = [
      "Hello! 👋 How can I help you?",
      "Hi there! 😊 What's on your mind?",
      "Welcome back! Ready to chat.",
      "Hey! Nice to see you."
    ];
    return randomChoice(greetings);
  }

  if (msg.includes("how are you")) {
    return randomChoice([
      "I'm doing great, thanks!",
      "Feeling helpful today. How can I assist?",
      "I am ready to chat with you!"
    ]);
  }

  if (msg.includes("your name") || msg.includes("who are you")) {
    return "I am a friendly Rule-Based AI Chatbot built in TypeScript.";
  }

  if (msg.includes("time")) {
    return `Current Time: ${new Date().toLocaleTimeString()}`;
  }

  if (msg.includes("date")) {
    return `Today's Date: ${new Date().toLocaleDateString()}`;
  }

  if (msg.includes("day")) {
    return `Today is ${new Date().toLocaleDateString("en-US", { weekday: "long" })}.`;
  }

  if (msg.includes("weather")) {
    return "Weather info is not connected yet, but it looks like a good day to build something!";
  }

  if (msg.includes("ai")) {
    return "AI stands for Artificial Intelligence. I can chat with you using simple rules and text patterns.";
  }

  if (msg.includes("python")) {
    return "Python is a popular programming language used for AI, web development, and automation.";
  }

  if (msg.includes("typescript")) {
    return "TypeScript is JavaScript with types. It helps catch errors early and makes code easier to maintain.";
  }

  if (msg.includes("thank")) {
    return randomChoice(["You're welcome!", "Happy to help!", "Anytime!"]);
  }

  if (msg.includes("bye") || msg.includes("goodbye") || msg.includes("see you")) {
    return "Goodbye! Have a nice day.";
  }

  if (msg.includes("joke")) {
    const jokes = [
      "Why do programmers hate nature? Too many bugs!",
      "Debugging is like being a detective in a crime movie.",
      "I would tell you a UDP joke, but you might not get it.",
      "Programmer: A machine that turns coffee into code."
    ];
    return randomChoice(jokes);
  }

  if (msg.includes("motivate") || msg.includes("inspire") || msg.includes("quote")) {
    const quotes = [
      "Success comes from consistency.",
      "Every expert was once a beginner.",
      "Keep learning and keep growing.",
      "Never give up on your dreams."
    ];
    return randomChoice(quotes);
  }

  if (msg.includes("help")) {
    return `Available Commands:\n- hello\n- how are you\n- time\n- date\n- day\n- joke\n- weather\n- help\n- my name is <name>\n- who am i\n- 10+20 or 5 * 3\n- motivate\n- bye\n`;
  }

  return "Sorry, I don't understand that yet. Try 'help' to see what I can do.";
}

function chat() {
  rl.question("You: ", (input) => {
    if (input.trim().toLowerCase() === "exit") {
      console.log("Chatbot: Goodbye!");
      rl.close();
      return;
    }

    console.log("Chatbot:", getResponse(input));
    chat();
  });
}

chat();