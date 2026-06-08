function showSemesterFields() {

    let currentSem = parseInt(document.getElementById("semester").value);

    for(let i = 1; i <= 7; i++) {

        let field = document.getElementById("sem" + i);

        if(i < currentSem) {
            field.style.display = "flex";
        }
        else {
            field.style.display = "none";
        }
    }
}

function calculateRequiredSGPA() {

    let currentSem = parseInt(document.getElementById("semester").value);
    let targetCgpa = parseFloat(document.getElementById("targetCgpa").value);

    if(isNaN(currentSem)) {
        alert("Please select your current semester.");
        return;
    }

    if(isNaN(targetCgpa)) {
        alert("Please enter your target CGPA.");
        return;
    }

    let totalSGPA = 0;

    for(let i = 1; i < currentSem; i++) {

        let sgpa = parseFloat(document.getElementById("sgpa" + i).value);

        if(isNaN(sgpa)) {
            alert("Please enter all previous semester SGPAs.");
            return;
        }

        totalSGPA += sgpa;
    }

    let completedSemesters = currentSem - 1;
    let remainingSemesters = 8 - completedSemesters;

    let requiredAverage =
        ((targetCgpa * 8) - totalSGPA) / remainingSemesters;

    let result = document.getElementById("result");

    if(requiredAverage > 10) {

        result.innerHTML =
        "Target CGPA is not achievable. Required average SGPA: "
        + requiredAverage.toFixed(2);

        result.style.color = "#240101";
    }
    else {

        result.innerHTML =
        "You need an average SGPA of "
        + requiredAverage.toFixed(2)
        + " in the remaining "
        + remainingSemesters
        + " semester(s) to achieve a CGPA of "
        + targetCgpa + ".";

        result.style.color = "#101ee6";
    }
}