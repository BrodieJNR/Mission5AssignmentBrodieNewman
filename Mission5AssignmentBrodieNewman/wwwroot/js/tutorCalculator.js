// wwwroot/js/tutorCalculator.js

$(document).ready(function () {
    $("#calculateButton").on("click", function () {
        $("#hoursError").addClass("d-none");

        var hoursValue = $("#hoursInput").val();
        var hours = parseFloat(hoursValue);

        if (isNaN(hours) || hours <= 0) {
            $("#hoursError").removeClass("d-none");
            $("#totalOutput").val("");
            return;
        }

        var rate = parseFloat($("#rateInput").val());

        var total = hours * rate;

        $("#totalOutput").val(total.toFixed(2));
    });

    $("#clearButton").on("click", function () {
        $("#hoursError").addClass("d-none");
        $("#totalOutput").val("");
    });
});
