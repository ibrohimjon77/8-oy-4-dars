 const elForm = document.querySelector("#shapeForm") as HTMLFormElement;
 const shapeBox = document.getElementById("shape") as HTMLDivElement;

 elForm.addEventListener("submit", (e) => {
   e.preventDefault();

   const formData = new FormData(elForm);

   const shape = formData.get("shape") as string;
   const bgColor = formData.get("bgColor") as string;
   const height = Number(formData.get("height"));
   const width = Number(formData.get("width"));
   const radius = Number(formData.get("radius"));
   const borderColor = formData.get("borderColor") as string;
   const borderWidth = Number(formData.get("borderWidth"));

   shapeBox.innerHTML ="";

   const el = document.createElement("div");

   if (shape === "triangle") {
     el.style.width = "0";
     el.style.height = "0";
     el.style.borderLeft = `${width / 2}px solid transparent`;
     el.style.borderRight = `${width / 2}px solid transparent`;
     el.style.borderBottom = `${height}px solid ${bgColor}`;
   } else {
     el.style.width = width + "px";
     el.style.height = height + "px";
     el.style.backgroundColor = bgColor;
     el.style.borderRadius = shape === "circle" ? "50%" : radius + "px";
     el.style.border = `${borderWidth}px solid ${borderColor}`;
   }

   shapeBox.appendChild(el);
  elForm.reset();


  })




