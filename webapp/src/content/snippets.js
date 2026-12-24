export const SNIPPETS = {
  py: [
    ['for range', 'for ${i} in range(${10}):\n\t${}', 'loop'], ['for item', 'for ${item} in ${items}:\n\t${}', 'loop'], ['while loop', 'while ${condition}:\n\t${}', 'loop'],
    ['if else', 'if ${condition}:\n\t${}\nelse:\n\t${}', 'condition'], ['if elif else', 'if ${a}:\n\t${}\nelif ${b}:\n\t${}\nelse:\n\t${}', 'condition'], ['def function', 'def ${name}(${args}):\n\t${}\n\treturn ${result}', 'function'],
    ['class basic', 'class ${Name}:\n\tdef __init__(self, ${value}):\n\t\tself.${value} = ${value}\n', 'class'], ['try except', 'try:\n\t${}\nexcept ${ValueError} as e:\n\tprint(e)', 'errors'],
    ['input int', '${n} = int(input("${Enter a number: }"))', 'input'], ['input list', '${nums} = list(map(int, input().split()))', 'input'], ['with open', 'with open("${data.txt}", "${r}") as f:\n\t${text} = f.read()', 'file'],
    ['main guard', 'def main():\n\t${}\n\n\nif __name__ == "__main__":\n\tmain()', 'program'], ['list comprehension', '[${x} for ${x} in ${items} if ${x}]', 'list'], ['print f-string', 'print(f"${text} {${value}}")', 'output'],
    ['import numpy', 'import numpy as np\n', 'package'], ['import pandas', 'import pandas as pd\n', 'package'], ['plot line', 'import matplotlib.pyplot as plt\n\nplt.plot(${[1, 2, 3]}, ${[2, 4, 8]})\nplt.title("${Title}")\nplt.show()', 'chart'],
  ],
  js: [
    ['for loop', 'for (let ${i} = 0; ${i} < ${n}; ${i}++) {\n\t${}\n}', 'loop'], ['for of', 'for (const ${item} of ${items}) {\n\t${}\n}', 'loop'], ['if else', 'if (${condition}) {\n\t${}\n} else {\n\t${}\n}', 'condition'],
    ['function', 'function ${name}(${args}) {\n\t${}\n}', 'function'], ['arrow function', 'const ${name} = (${args}) => {\n\t${}\n};', 'function'], ['click listener', 'document.querySelector("${#button}").addEventListener("click", () => {\n\t${}\n});', 'event'],
    ['query selector', 'const ${el} = document.querySelector("${#id}");', 'page'], ['fetch json', 'const response = await fetch("${data.json}");\nconst data = await response.json();', 'data'], ['try catch', 'try {\n\t${}\n} catch (error) {\n\tconsole.error(error);\n}', 'errors'], ['console log', 'console.log(${});', 'output'],
    ['class', 'class ${Name} {\n\tconstructor(${value}) {\n\t\tthis.${value} = ${value};\n\t}\n}', 'class'],
  ],
  html: [
    ['html page', '<!DOCTYPE html>\n<html lang="en">\n<head>\n\t<meta charset="UTF-8">\n\t<meta name="viewport" content="width=device-width, initial-scale=1">\n\t<title>${Title}</title>\n\t<link rel="stylesheet" href="style.css">\n</head>\n<body>\n\t${}\n\t<script src="script.js"></script>\n</body>\n</html>', 'page'],
    ['link stylesheet', '<link rel="stylesheet" href="${style.css}">', 'link'], ['script file', '<script src="${script.js}"></script>', 'script'], ['image', '<img src="${photo.jpg}" alt="${description}">', 'image'],
    ['form', '<form>\n\t<label for="${name}">${Name}</label>\n\t<input id="${name}" name="${name}" required>\n\t<button>${Send}</button>\n</form>', 'form'], ['list', '<ul>\n\t<li>${}</li>\n\t<li>${}</li>\n</ul>', 'list'], ['table', '<table>\n\t<tr><th>${Name}</th><th>${Marks}</th></tr>\n\t<tr><td>${}</td><td>${}</td></tr>\n</table>', 'table'],
  ],
  css: [
    ['flex center', 'display: flex;\njustify-content: center;\nalign-items: center;', 'layout'], ['flex row', 'display: flex;\ngap: ${16px};\nflex-wrap: wrap;', 'layout'], ['grid columns', 'display: grid;\ngrid-template-columns: repeat(${2}, 1fr);\ngap: ${16px};', 'layout'],
    ['media phone', '@media (max-width: ${600px}) {\n\t${}\n}', 'responsive'], ['transition', 'transition: ${transform} 0.2s ease;', 'motion'], ['box reset', '* {\n\tbox-sizing: border-box;\n\tmargin: 0;\n}', 'reset'],
  ],
};
