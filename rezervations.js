function handleSubmit(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const reservation = {
        name: formData.get('name'),
        phone: formData.get('phone'),
        date: formData.get('date'),
        time: formData.get('time'),
        seats: formData.get('seats'),
        email: formData.get('email'),
        notes: formData.get('notes')
    };
    
    // Simulate form submission
    alert('Reservation submitted successfully!\n\n' + 
          'Name: ' + reservation.name + '\n' +
          'Date: ' + reservation.date + '\n' +
          'Time: ' + reservation.time + '\n' +
          'Seats: ' + reservation.seats);
    
    // Reset form
    event.target.reset();
}

// Add smooth focus animations
document.querySelectorAll('input, textarea').forEach(element => {
    element.addEventListener('focus', function() {
        this.style.transform = 'translateY(-2px)';
        this.style.boxShadow = '0 5px 15px rgba(212, 175, 55, 0.2)';
    });
    
    element.addEventListener('blur', function() {
        this.style.transform = 'translateY(0)';
        this.style.boxShadow = 'none';
    });
});