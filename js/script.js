var width = $(window).width();

$(document).ready(function () {


    $('[data-toggle="tooltip"]').tooltip();


    $('.navbar-toggler-icon').click(function(){
        $('.Body_overlay').css('display','block');
        $('body').css({
            'height':'100vh',
            'overflow-y':'hidden'
        });
    })

    $('#CloseNavMenu').click(function(){
        $('.Body_overlay').css('display','none');
        $('body').css({
            'height':'auto',
            'overflow-y':'auto'
        });
    })


    $(function () {
        $("ul.dropdown-menu [data-toggle='dropdown']").on("click", function (event) {
            event.preventDefault();
            event.stopPropagation();

            $(this).siblings().toggleClass("show");


            if (!$(this).next().hasClass('show')) {
                $(this).parents('.dropdown-menu').first().find('.show').removeClass("show");
            }
            $(this).parents('li.nav-item.dropdown.show').on('hidden.bs.dropdown', function (e) {
                $('.dropdown-submenu .show').removeClass("show");
            });

        });
    });

    $(document).on("click", function (event) {
        if ($(this).width() <= 991) {
            var $trigger = $(".navbar");
            if ($trigger !== event.target && !$trigger.has(event.target).length) {
                $("#navbarContent").removeClass('show');
                $('.navbar-toggler').addClass("collapsed");
                $('.Body_overlay').css('display','none');
                $('body').css({
                    'height':'auto',
                    'overflow-y':'auto'
                });
            }
        }
    });


    $('.search_box_popup .search_input').focus(function(){
        $('.search_box_popup .search_btn').css({
            'visibility':'visible',
            'opacity':'1'
        })
        $(this).css('margin-bottom','20px');
    })



    var scrollButton = $(".scroll_top");
    $(window).scroll(function () {
        if ($('body').css('direction') == 'ltr') {
            if ($(this).scrollTop() > 500) {
                scrollButton.css({
                    'opacity': '1',
                    'visibility': 'visible',
                    'right': '50px'
                })
            }
            else {
                scrollButton.css({
                    'opacity': '0',
                    'visibility': 'hidden',
                    'right': '0px'
                })
            }
        }
        else {
            if ($(this).scrollTop() > 500) {
                scrollButton.css({
                    'opacity': '1',
                    'visibility': 'visible',
                    'left': '50px'
                })
            }
            else {
                scrollButton.css({
                    'opacity': '0',
                    'visibility': 'hidden',
                    'left': '0px'
                })
            }
        }

    });

    scrollButton.click(function () {
        $("html,body").animate({ scrollTop: 0 }, 1000);
    });   



    $(window).scroll(function () {
        if ($(this).width() > 991) {
            var sc = $(this).scrollTop();
            if (sc > 10) {
                $('.MainNav').css({
                    'background-color':'#13305E'
                });
            }    
            else {
                $('.MainNav').css({
                    'background-color':'transparent'
                });
            }
        }
    });


    $(window).resize(function () {
        var sc = $(this).scrollTop();
        if ($(this).width() != width) {
            if ($(this).width() > 991) {
                $('.Body_overlay').css('display','none');
                if (sc > 10) {
                    $('.MainNav').css({
                        'background-color':'#13305E'
                    });
                }    
                else {
                    $('.MainNav').css({
                        'background-color':'transparent'
                    });
                }
            }
            else {
                if (sc > 10) {
                    $('.MainNav').css({
                        'background-color':'#FFF'
                    });
                }    
                else {
                    $('.MainNav').css({
                        'background-color':'#FFF'
                    });
                }
            }
            width = $(window).width();
        }
    });


});






