const firebaseConfig = {
  apiKey: "AIzaSyBDoUVW7TEtTXJqKNO349XUued3GQ4-kR8",
  authDomain: "minor-project-d2ad1.firebaseapp.com",
  databaseURL: "https://minor-project-d2ad1-default-rtdb.firebaseio.com",
  projectId: "minor-project-d2ad1",
  storageBucket: "minor-project-d2ad1.firebasestorage.app",
  messagingSenderId: "500865664668",
  appId: "1:500865664668:web:52607699b8dcde31da4f59",
};

firebase.initializeApp(firebaseConfig);

var minor_ProjectDB = firebase.database().ref("minor_Project");

document.getElementById('minor_Project').addEventListener("submit" ,submitForm);

function submitForm(e) {
    e.preventDefault();

    var name = getElementVal('name');
    var email = getElementVal("email");
    var phone = getElementVal("phone");
    var date = getElementVal("date");
    var time = getElementVal("time");
    var guests = getElementVal("guests");
    var tableType = getElementVal("tableType");

    saveMessages(name, email, phone, date, time, guests, tableType);

    
}

const saveMessages = (name, email, phone, date, time, guests, tableType) => {
    var newMinor_Project = minor_ProjectDB.push();

    newMinor_Project.set({
        name : name,
        email : email,
        phone : phone,
        date : date,
        time : time,
        guests : guests,
        tableType : tableType,
    })

    .then(() => {

        // ✅ AUTO RESET FORM
        document.getElementById("minor_Project").reset();

        console.log("Form Reset Successful");

    })
    .catch((error) => {
        console.error("Error:", error);
    });

};
const getElementVal = (id) => {
    return document.getElementById(id).value;
};
