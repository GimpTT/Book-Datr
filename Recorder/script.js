const toBase64 = file => new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
});

let bigAhhJSON = {
    bigAhhArr:[]
};

dataBase = bigAhhJSON.bigAhhArr
let submitButton = document.querySelector('#submit');
let title = document.querySelector('#title');
let author = document.querySelector('#author');
let image = document.querySelector('#image');



submitButton.addEventListener('click', async()=>{
    let file = image.files[0];

    if(!file){
        return;
    }

    new Compressor(file, {
        quality: 0.5,
        maxWidth: 480,
        resize: "contain",

        async success(result){
            const bytes = new Uint8Array(await result.arrayBuffer());
            const base64 = bytes.toBase64();
            let json  = {
                title: title.value,
                author: author.value,
                image: base64
            }
            dataBase.push(json)

            title.value = ''
            author.value = ''
            image.value = []
            submitButton.style.backgroundColor = "#d1d1d1"
        },
        error(err){
            console.log(err.message);
            submitButton.style.backgroundColor = "#ff0000"
        }
    });

})

let downloadBtn = document.querySelector('#download');
downloadBtn.addEventListener('click', ()=>{
    let data  = bigAhhJSON
    let filename = "BIG DATA JSON"
    const jsonText = typeof data === "string" ? data : JSON.stringify(data, null, 2);
    const blob = new Blob([jsonText], { type: "application/json;charset=utf-8" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = filename.endsWith(".json") ? filename : `${filename}.json`;
    link.style.display = "none";

    document.body.appendChild(link);
    link.click();
    link.remove();
})