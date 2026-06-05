import { FONT_OPTIONS } from "./fontOptions";

export const SECTIONS = [
  {
    id: "name",
    label: "My Name",
    emoji: "🏷️",
    blocks: [
      {
        language: "HTML",
        lines: [
          { type: "code", content: '<h1 id="my-name">' },
          {
            type: "code",
            content: "  ",
            tokens: [
              {
                type: "input",
                stateKey: "myName",
                inputType: "text",
                hint: '💡 Type your name here! Try: "Alex", "Yasmine", "Code Kid"',
              },
            ],
          },
          { type: "code", content: "</h1>" },
        ],
      },
      {
        language: "CSS",
        lines: [
          { type: "code", content: '#my-name {' },
          {
            type: "property",
            prop: "color",
            tokens: [
              {
                type: "input",
                stateKey: "nameColor",
                inputType: "color",
                hint: '💡 Try: "hotpink", "royalblue", "gold", "#ff6600"',
              },
            ],
          },
          {
            type: "property",
            prop: "font-size",
            tokens: [
              {
                type: "input",
                stateKey: "nameFontSize",
                inputType: "number",
                min: 10,
                max: 120,
                hint: "💡 This controls how BIG your text is! Try 64 or 80",
              },
              { type: "unit", content: "px" },
            ],
          },
          {
            type: "property",
            prop: "font-family",
            tokens: [
              {
                type: "select",
                stateKey: "nameFontFamily",
                options: FONT_OPTIONS,
                hint: "💡 Pick a font style for your name!",
              },
            ],
          },
          {
            type: "property",
            prop: "text-align",
            tokens: [
              {
                type: "select",
                stateKey: "nameTextAlign",
                options: [
                  { value: "left", label: "left" },
                  { value: "center", label: "center" },
                  { value: "right", label: "right" },
                ],
                hint: "💡 Move your name left, center, or right!",
              },
            ],
          },
          { type: "code", content: "}" },
        ],
      },
    ],
  },
  {
    id: "style",
    label: "My Style",
    emoji: "🎨",
    blocks: [
      {
        language: "CSS",
        lines: [
          { type: "code", content: "body {" },
          {
            type: "property",
            prop: "background-color",
            tokens: [
              {
                type: "input",
                stateKey: "pageBackground",
                inputType: "color",
                hint: '💡 Try: "lightyellow", "lightblue", "lavender", "pink"',
              },
            ],
          },
          {
            type: "property",
            prop: "font-family",
            tokens: [
              {
                type: "select",
                stateKey: "pageFontFamily",
                options: FONT_OPTIONS,
                hint: "💡 This changes the font for your whole page!",
              },
            ],
          },
          {
            type: "property",
            prop: "color",
            tokens: [
              {
                type: "input",
                stateKey: "bodyTextColor",
                inputType: "color",
                hint: '💡 Try: "navy", "darkgreen", "purple", "black"',
              },
            ],
          },
          { type: "code", content: "}" },
        ],
      },
    ],
  },
  {
    id: "bio",
    label: "About Me",
    emoji: "📝",
    blocks: [
      {
        language: "HTML",
        lines: [
          { type: "code", content: '<p id="bio">' },
          {
            type: "code",
            content: "  ",
            tokens: [
              {
                type: "input",
                stateKey: "bioLine1",
                inputType: "text",
                hint: '💡 Start a sentence! Try: "I love", "My hobby is"',
              },
              { type: "unit", content: " " },
              {
                type: "input",
                stateKey: "bioInterest1",
                inputType: "text",
                hint: '💡 What do you love? Try: "coding", "football", "cats"',
              },
              { type: "unit", content: " 🎮" },
            ],
          },
          {
            type: "code",
            content: "  ",
            tokens: [
              {
                type: "input",
                stateKey: "bioLine2",
                inputType: "text",
                hint: '💡 Try: "My favourite colour is", "I like"',
              },
              { type: "unit", content: " " },
              {
                type: "input",
                stateKey: "bioFavColor",
                inputType: "text",
                hint: '💡 Your fav colour! Try: "purple", "electric blue"',
              },
              { type: "unit", content: " 🎨" },
            ],
          },
          { type: "code", content: "</p>" },
        ],
      },
      {
        language: "CSS",
        lines: [
          { type: "code", content: "#bio {" },
          {
            type: "property",
            prop: "color",
            tokens: [
              {
                type: "input",
                stateKey: "bioColor",
                inputType: "color",
                hint: '💡 Try: "navy", "darkpurple", "teal"',
              },
            ],
          },
          {
            type: "property",
            prop: "font-size",
            tokens: [
              {
                type: "input",
                stateKey: "bioFontSize",
                inputType: "number",
                min: 10,
                max: 80,
                hint: "💡 Make your bio text bigger or smaller!",
              },
              { type: "unit", content: "px" },
            ],
          },
          {
            type: "property",
            prop: "text-align",
            tokens: [
              {
                type: "select",
                stateKey: "bioTextAlign",
                options: [
                  { value: "left", label: "left" },
                  { value: "center", label: "center" },
                  { value: "right", label: "right" },
                ],
                hint: "💡 Align your bio text!",
              },
            ],
          },
          { type: "code", content: "}" },
        ],
      },
    ],
  },
  {
    id: "button",
    label: "My Button",
    emoji: "🔘",
    blocks: [
      {
        language: "HTML",
        lines: [
          { type: "code", content: '<button id="my-btn">' },
          {
            type: "code",
            content: "  ",
            tokens: [
              {
                type: "input",
                stateKey: "buttonText",
                inputType: "text",
                hint: '💡 What should your button say? Try: "Click me!", "Hi!"',
              },
            ],
          },
          { type: "code", content: "</button>" },
        ],
      },
      {
        language: "CSS",
        lines: [
          { type: "code", content: "#my-btn {" },
          {
            type: "property",
            prop: "background-color",
            tokens: [
              {
                type: "input",
                stateKey: "buttonBg",
                inputType: "color",
                hint: '💡 Button background! Try: "orange", "lime", "deeppink"',
              },
            ],
          },
          {
            type: "property",
            prop: "color",
            tokens: [
              {
                type: "input",
                stateKey: "buttonColor",
                inputType: "color",
                hint: '💡 Button text color! Try: "white", "black", "yellow"',
              },
            ],
          },
          {
            type: "property",
            prop: "font-size",
            tokens: [
              {
                type: "input",
                stateKey: "buttonFontSize",
                inputType: "number",
                min: 10,
                max: 60,
                hint: "💡 Size of the text inside your button!",
              },
              { type: "unit", content: "px" },
            ],
          },
          {
            type: "property",
            prop: "padding",
            tokens: [
              {
                type: "input",
                stateKey: "buttonPadding",
                inputType: "number",
                min: 0,
                max: 80,
                hint: "💡 Space inside the button — bigger = puffier button!",
              },
              { type: "unit", content: "px" },
            ],
          },
          {
            type: "property",
            prop: "border-radius",
            tokens: [
              {
                type: "input",
                stateKey: "buttonBorderRadius",
                inputType: "number",
                min: 0,
                max: 100,
                hint: "💡 Rounded corners! Try 0 for sharp, 50 for pill shape",
              },
              { type: "unit", content: "px" },
            ],
          },
          {
            type: "property",
            prop: "border-style",
            tokens: [
              {
                type: "select",
                stateKey: "buttonBorderStyle",
                options: [
                  { value: "none", label: "none" },
                  { value: "solid", label: "solid" },
                  { value: "dashed", label: "dashed" },
                  { value: "dotted", label: "dotted" },
                  { value: "double", label: "double" },
                ],
                hint: "💡 Add a border around your button!",
              },
            ],
          },
          {
            type: "property",
            prop: "border-width",
            tokens: [
              {
                type: "input",
                stateKey: "buttonBorderWidth",
                inputType: "number",
                min: 0,
                max: 20,
                hint: "💡 How thick should the border be?",
              },
              { type: "unit", content: "px" },
            ],
          },
          {
            type: "property",
            prop: "border-color",
            tokens: [
              {
                type: "input",
                stateKey: "buttonBorderColor",
                inputType: "color",
                hint: '💡 Border color! Try: "black", "navy", "red"',
              },
            ],
          },
          { type: "code", content: "}" },
        ],
      },
    ],
  },
];
