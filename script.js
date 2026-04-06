$(document).ready(function(){

    function loadPage(page){
        $("#content").fadeOut(200, function(){
            $("#content").load(page, function(){
                $("#content").fadeIn(300);
            });
        });
    }

    loadPage("home.html");

    $(".nav-menu a").click(function(e){
        e.preventDefault();

        $(".nav-menu a").removeClass("active");
        $(this).addClass("active");

        let page = $(this).data("page");
        loadPage(page);

        $("#nav-menu").removeClass("show");
    });

    // hamburger tanpa berubah jadi X
    $("#menu-toggle").click(function(){
        $("#nav-menu").toggleClass("show");
    });

});