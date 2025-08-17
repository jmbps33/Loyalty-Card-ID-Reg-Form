
// Loyalty Card Registration System JavaScript
let currentStep = 1;
let applications = JSON.parse(localStorage.getItem('loyaltyApplications')) || [];
let currentApplication = {};
let isDrawing = false;
let canvas, ctx;

// Initialize signature canvas and load applications
document.addEventListener('DOMContentLoaded', function() {
    canvas = document.getElementById('signatureCanvas');
    ctx = canvas.getContext('2d');
    
    canvas.addEventListener('mousedown', startDrawing);
    canvas.addEventListener('mousemove', draw);
    canvas.addEventListener('mouseup', stopDrawing);
    canvas.addEventListener('mouseout', stopDrawing);
    
    // Touch events for mobile
    canvas.addEventListener('touchstart', handleTouch);
    canvas.addEventListener('touchmove', handleTouch);
    canvas.addEventListener('touchend', stopDrawing);
});

function updateZipCode() {
    const barangaySelect = document.getElementById('barangay');
    const zipcodeInput = document.getElementById('zipcode');
    if (barangaySelect.value) {
        zipcodeInput.value = '4215';
    }
}

function detectGender() {
    const firstName = document.getElementById('firstName').value.toUpperCase().trim();
    const genderInput = document.getElementById('gender');
    const maleNames = ['JUAN', 'JOSE', 'PEDRO', 'MICHAEL', 'MARK']; // shortened for brevity
    const femaleNames = ['MARIA', 'ANA', 'ROSA', 'GRACE', 'LUZ'];  // shortened for brevity

    if (firstName) {
        if (maleNames.includes(firstName)) {
            genderInput.value = 'MALE';
        } else if (femaleNames.includes(firstName)) {
            genderInput.value = 'FEMALE';
        } else {
            genderInput.value = 'NAME NOT RECOGNIZED - PLEASE SELECT';
        }
    } else {
        genderInput.value = '';
    }
}

// ... (all other functions like nextStep, validateCurrentStep, handlePhotoUpload, startDrawing, draw, stopDrawing, handleTouch, clearSignature, updateReviewInfo, submitRegistration, generateClaimStub, printStub, downloadStub, backToMain, showAdminPortal, showRegistrationForm, resetForm, loadApplications, toggleStatus, printApplication, deleteApplication go here)
