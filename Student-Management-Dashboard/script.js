$(document).ready(function () {

    let count = 0;

    $("#studentForm").submit(function (event) {
        event.preventDefault();

        let name = $("#studentName").val().trim();
        let email = $("#studentEmail").val().trim();

        if (name === "" || email === "") {
            $("#message").text("Please fill in all fields.").css("color", "red");
            return;
        }

        let student = $("<div>").addClass("student-card");

        let details = $("<div>");
        details.append($("<h3>").text(name));
        details.append($("<p>").text(email));

        let deleteBtn = $("<button>")
            .text("Delete")
            .addClass("delete-btn");

        student.append(details);
        student.append(deleteBtn);

        $("#emptyMessage").hide();
        $("#studentList").append(student);

        count++;
        $("#count").text(count);

        $("#message").text("Student added successfully!").css("color", "green");

        $("#studentForm")[0].reset();
    });

    $("#studentList").on("click", ".delete-btn", function () {

        $(this).parent().slideUp(300, function () {
            $(this).remove();

            count--;
            $("#count").text(count);

            if (count === 0) {
                $("#emptyMessage").show();
            }
        });

    });

    $("#toggleBtn").click(function () {

        $("#studentList").slideToggle();

        if ($(this).text() === "Hide Students") {
            $(this).text("Show Students");
        } else {
            $(this).text("Hide Students");
        }

    });

});