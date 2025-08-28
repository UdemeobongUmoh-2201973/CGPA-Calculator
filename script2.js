let CourseCode = document.getElementById("course_code");
let CreditUnit = document.getElementById("credit_unit");
let Grade = document.getElementById("grade");

let AddCourse_Button = document.getElementById("add_course");
AddCourse_Button.addEventListener("click", input_course_grade);
let Calculate_Button = document.getElementById("calculate");
Calculate_Button.addEventListener("click", display_cgpa);

let Table = document.getElementById("course_table");
let CGPA_Label = document.getElementById("cgpa");

let no_of_courses = 0;

function tableToArray(tableId) {
  
  let table = document.getElementById(tableId);
  let data = [];

  if (!table) {
    console.error("Table not found.");
    return data;
  }

  for (let row of table.rows) {
    let rowData = [];
    for (let cell of row.cells) {
      rowData.push(cell.textContent.trim());
    }
    data.push(rowData);
  }

  return data;
}


function input_course_grade() {
    // Takes in input of course code, credit unit and grade...
    // and adds it to the table.

    if(CourseCode.value && CreditUnit.value && Grade.value){

        newRow = `
            <tr class='row-${no_of_courses}'>
                <td>${CourseCode.value}</td>
                <td>${CreditUnit.value}</td>
                <td>${Grade.value}</td>
                <td><button class="remove" onclick=delete_row(${no_of_courses})>Remove</button></td>
            </tr>`;


        Table.innerHTML += newRow;

        CourseCode.value = "";
        CreditUnit.value = "";
        Grade.value = "";

        no_of_courses += 1;

    }
    else{
        alert("Please fill in all the inputs.");
    }

}

function delete_row(row_no) {
    row = document.querySelector(`.row-${row_no}`);
    row.remove();

    no_of_courses -= 1;
}

function grade_to_point(grade){
    switch(grade){
        case "A":
            return 5;

        case "B":
            return 4;

        case "C":
            return 3;

        case "D":
            return 2;

        case "E":
            return 1;

        case "F":
            return 0;
        
        default:
            return;
        
    }
}

function display_cgpa(){
    let table_data = tableToArray("course_table");
    
    let course_codes = [];
    let all_grades = [];
    let all_credit_units = [];

    for(let i = 1; i < table_data.length; i++){
        let row = table_data[i];

        course_codes.push(row[0]);
        all_grades.push(row[2]);
        all_credit_units.push(Number(row[1]));
    }

    
    let cgpa_value = calculate_cgpa(all_credit_units, all_grades);
    CGPA_Label.textContent = `CGPA: ${parseFloat(cgpa_value.toFixed(2))}`;
    
}

function calculate_cgpa(credit_units, grades) {
    
    var total_weighted_score = 0;
    var total_credits = 0;

    let grade, credit_unit, grade_point, weighted_point;

    for(let idx = 0; idx < credit_units.length; idx++){
        grade = grades[idx];
        credit_unit = credit_units[idx];
        
        grade_point = grade_to_point(grade);
        weighted_point = grade_point * credit_unit;
        
        total_credits += credit_unit;
        total_weighted_score += weighted_point;
    }

    return (total_weighted_score / total_credits);

}
