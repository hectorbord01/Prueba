//Scripts to open and close the modals.
let libros;
let modal;
let genero;
let letras;
let filtrogenero;
let filtroletras;
let fondo;
let fondo2;
let bañadiralq;
let cruzmodal;
let cruzañadir;
let cruzerrores;
let cruzmodificar;
let contenedor;



window.onload = function() {
   
  //When the page starts, it checks that the box variable exists in the header and if it contains it, it goes to the function that opens the box with extra information on rentals, books or users.
  urlmodal = window.location.search;
  if( urlmodal.indexOf("?caja=") > -1){
    abrirmodal();
  }
  
    //Variables that collect html elements by their class or their id
    libros = document.getElementsByClassName("cajas");
    genero = document.getElementById("genero");
    letras = document.getElementById("letras");
    bañadiralq = document.getElementById("bañadiralq")
    cruzmodal = document.getElementById("cruzmodal");
    cruzañadir = document.getElementById("cruzañadir");
    cruzerrores = document.getElementById("cruzerrores");
    cruzmodificar = document.getElementById("cruzmodificar");

    
    //Loop that adds a click event to all rental, book and user boxes.
    for(let i=0; i<libros.length; i++){
      libros[i].addEventListener("click",url );
    }

    //Check if the genero element exists on the page, if so it adds an event to perform the function mostrargenero
    if(genero != null){
      genero.addEventListener("click",mostrargenero);
    }
      
    //Check if the letras element exists on the page, if so it adds an event to perform the function mostrarletras
    if(letras != null){
      letras.addEventListener("click",mostrarletras);
    }

    //Check if the cruzmodal element exists on the page, if so it adds an event to perform the function cerrarmodal
    if(cruzmodal != null){
      cruzmodal.addEventListener("click", cerrarmodal);
    }

    //Check if the cruzañadir element exists on the page, if so it adds an event to perform the function cerrarañadir
    if(cruzañadir != null){
      cruzañadir.addEventListener("click", cerrarañadir);
    }

    //Check if the cruzerrores element exists on the page, if so it adds an event to perform the function cerrarerrores
    if(cruzerrores != null){
      cruzerrores.addEventListener("click", cerrarerrores);
    }

    //Check if the cruzmodificar element exists on the page, if so it adds an event to perform the function cerrarmodificar
    if(cruzmodificar != null){
      cruzmodificar.addEventListener("click", cerrarmodificar);
    }

    //Check if the bañadiralq element exists on the page, if so it adds an event to perform the function abrirañadir
    if(bañadiralq != null){
      bañadiralq.addEventListener("click",abrirañadir);
    }
  }

//Function that shows the possible genres for the book search section
  function mostrargenero(){
    
    filtrogenero = document.getElementById("filtrogenero");
    filtroletras = document.getElementById("filtroletras");
    contenedor = document.getElementById("contenedor");
    if(filtrogenero.classList.contains("oculto")){
      
      filtrogenero.classList.remove("oculto");
      contenedor.classList.add("espaciogenero");
      console.log("1");

      if(!filtroletras.classList.contains("oculto")){
        filtroletras.classList.add("oculto");
        contenedor.classList.add("espaciogenero");
        console.log("2");

      }
    }else{
      filtrogenero.classList.add("oculto");
      contenedor.classList.add("espacioletras");
      console.log("3");

    if(filtroletras.classList.contains("oculto")){
      
      contenedor.classList.remove("espaciogenero");
      contenedor.classList.remove("espacioletras");
      console.log("4");

    }else{
      filtroletras.classList.add("oculto");
      contenedor.classList.add("espacioletras");
      console.log("5");

    }
    }

  }

  //function that shows the letters for the book search section
  function mostrarletras(){
    filtrogenero = document.getElementById("filtrogenero");
    filtroletras = document.getElementById("filtroletras");
    contenedor = document.getElementById("contenedor");

    if(filtroletras.classList.contains("oculto")){
      filtroletras.classList.remove("oculto");
      contenedor.classList.add("espacioletras");
      contenedor.classList.remove("espaciogenero");
      console.log("6");


      if(!filtrogenero.classList.contains("oculto")){
        filtrogenero.classList.add("oculto")
        contenedor.classList.add("espacioletras");
        console.log("7");

      }
    }else{
      filtroletras.classList.add("oculto");
      contenedor.classList.remove("espaciogenero");
      contenedor.classList.remove("espacioletras");
      console.log("8");

      if(!filtrogenero.classList.contains("oculto")){
        filtrogenero.classList.add("oculto");
        contenedor.classList.add("espaciogenero");
        console.log("9");

      }
    }
  }


  //Function that sends a variable through the header of the web page indicating to php what data it will have to put in the extra data box (modal).
  function url(){
    id = this.id;
    window.location.href = "?caja=" + id;
  }


  //Function that opens the boxes of extra information about rentals, books or users
  function abrirmodal(){
    modal = document.getElementById("modal");
    fondo = document.getElementById("fondo");
    
    modal.classList.remove("oculto");
    fondo.classList.remove("oculto");
    fondo.classList.add("fullheight");

    fondo.addEventListener("click", cerrarmodal );
  }

  //Function that closes the boxes of extra information about rentals, books or users
  function cerrarmodal(){
    
    if(window.location.href.indexOf("/index.php") > -1){
      window.history.pushState("object or string", "Title", "/" + "LibraryWebby/php/index.php" );
    }

    if(window.location.href.indexOf("/libros.php") > -1){
      window.history.pushState("object or string", "Title", "/" + "LibraryWebby/php/libros.php" );
    }

    if(window.location.href.indexOf("/usuarios.php") > -1){
      window.history.pushState("object or string", "Title", "/" + "LibraryWebby/php/usuarios.php" );
    }

    if(window.location.href.indexOf("/perfil.php") > -1){
      window.history.pushState("object or string", "Title", "/" + "LibraryWebby/php/perfil.php" );
    }
    
    fondo.classList.add("oculto");
    modal.classList.add("oculto");  
  }

//Function that opens the boxes to add a new rental, book or user
  function abrirañadir(){

    añadiralq = document.getElementById("añadiralq");
    fondo = document.getElementById("fondo");
    
    añadiralq.classList.remove("oculto");
    fondo.classList.remove("oculto");
    fondo.classList.add("fullheight");

    fondo.addEventListener("click", cerrarañadir );
  }

//Function that closes the boxes to add a new rental, book or user
  function cerrarañadir(){

    fondo.classList.add("oculto");
    añadiralq.classList.add("oculto");  
  }

//Function that closes validation error messages
  function cerrarerrores(){
    errores = document.getElementById("errores");
    errores.classList.add("oculto");
  }

//Function that opens the boxes that users and books modify
  function abrirmodificar(){

    fondo2 = document.getElementById("fondo2");
    modificar = document.getElementById("modificar");
    modificar.classList.remove("oculto");
  
    fondo2.classList.remove("oculto");
    fondo2.classList.add("fullheight");
    fondo2.addEventListener("click", cerrarmodificar );
  }
  //Function that closes the boxes that users and books modify
  function cerrarmodificar(){
    modificar = document.getElementById("modificar");
    
    modificar.classList.add("oculto"); 
    fondo2.classList.add("oculto");
 
  }

