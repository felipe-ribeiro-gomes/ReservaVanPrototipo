$(document).ready(function() {
    $('#LoginForm').on('submit', function(event) {
        let self = $(event.target);
        console.log(self);

        if (!self.valid())
            return false;

        location.href = "index.html";
    });
});