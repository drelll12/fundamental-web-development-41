//VARIABLE : untuk menyimpan data/informasi
// syntax : var NAMAVARIABLE 
var programName = 'JCWD';
console.log(programName);


// Rules pembuatan vaiable 
// 1. nama variable tidak boleh ambigu
var streetname = 'Bung karno';
console.log(streetname);

// 2. Nama variable bisa ditulis dengan format camelCase, PascalCase, snake_case
var studentName;
var StudentName;
var student_name;

// student score module01
var studentScoreModule01 = 100;
var StudentScoreModule01 = 90;
var student_score_module01 = 70;
console.log(studentScoreModule01);
console.log(student_score_module01);
console.log(StudentScoreModule01);

// Nama variable tidak boleh diawali dengan angka atau special karakter (kecuali _ dan $)
//var 5$tudent;
//var @student;
//var !student;
var _student; // boleh
var $tudent; // boleh
//                                 var      x       let        x const
// Nama variable boleh duplikat?  Yes                No            No
var studentScore1 = 100;
var studentScore2 = 200;
console.log(studentScore1);
console.log(studentScore2);
//var boleh variablenya ditumpuk dengan nama yang sama tetapi hasilnya akan muncul di program yang terakhir

const programName1 = 'JCWD';
const programName2 = 'JCDM';
console.log(programName1);
//const tidak boleh ditumpuk tidak boleh di ganti, dia bersifat abadi

// Isi variable bisa diubah?      Yes                Yes            No
// const examModule01Score = 100;
// examModule01Score = 80;
// console.log(examModule01Score);

//Punya aturan Scope?              No                Yes            Yes

const footballName = 'Timnas';
{
    const footballName = 'Malaysia';
    console.log(footballName);
}
console.log(footballName);
// variable atau program yang berada dalam kurung "{}" memiliki scope tersendiri atau area tersendiri yang tidak bisa diganggu