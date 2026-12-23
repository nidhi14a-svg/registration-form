$(document).ready(function () {

    // Show or clear an error message for a field
    function setError($field, message) {
        var $group = $field.closest(".form-group");
        $group.find(".error").text(message);
        if (message) {
            $field.addClass("input-error");
        } else {
            $field.removeClass("input-error");
        }
    }

    $("#regForm").on("submit", function (e) {
        var isValid = true;

        var name    = $.trim($("#name").val());
        var email   = $.trim($("#email").val());
        var phone   = $.trim($("#phone").val());
        var course  = $("#course").val();
        var gender  = $("input[name='gender']:checked").val();
        var address = $.trim($("#address").val());

        // Name
        if (name === "") {
            setError($("#name"), "Name is required.");
            isValid = false;
        } else {
            setError($("#name"), "");
        }

        // Email
        var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (email === "") {
            setError($("#email"), "Email is required.");
            isValid = false;
        } else if (!emailPattern.test(email)) {
            setError($("#email"), "Please enter a valid email.");
            isValid = false;
        } else {
            setError($("#email"), "");
        }

        // Phone
        var phonePattern = /^[0-9]{10}$/;
        if (phone === "") {
            setError($("#phone"), "Phone number is required.");
            isValid = false;
        } else if (!phonePattern.test(phone)) {
            setError($("#phone"), "Phone number must be 10 digits.");
            isValid = false;
        } else {
            setError($("#phone"), "");
        }

        // Course
        if (course === "") {
            setError($("#course"), "Please select a course.");
            isValid = false;
        } else {
            setError($("#course"), "");
        }

        // Gender
        if (!gender) {
            $(".radio-group").closest(".form-group").find(".error").text("Please select your gender.");
            isValid = false;
        } else {
            $(".radio-group").closest(".form-group").find(".error").text("");
        }

        // Address
        if (address === "") {
            setError($("#address"), "Address is required.");
            isValid = false;
        } else {
            setError($("#address"), "");
        }

        // Stop submission if anything is invalid
        if (!isValid) {
            e.preventDefault();
        }
    });

    // Clear the error as soon as the user types or changes a field
    $("#regForm input, #regForm select, #regForm textarea").on("input change", function () {
        if ($(this).attr("type") === "radio") {
            $(".radio-group").closest(".form-group").find(".error").text("");
        } else {
            setError($(this), "");
        }
    });

});
