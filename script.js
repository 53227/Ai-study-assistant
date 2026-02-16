function generatePrompt(){

let notes=document.getElementById("notes").value;

let prompt=`You are an expert tutor.

1. Summarize the following notes
2. Explain in simple language
3. Create 5 revision questions

Notes:
${notes}`;

document.getElementById("output").value=prompt;
}
