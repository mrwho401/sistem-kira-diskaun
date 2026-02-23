describe('Ujian Sistem Kiraan Diskaun', () => {
  it('Mengira jumlah selepas diskaun dengan betul', () => {
    // Layari fail index.html
    cy.visit('index.html'); 
    
    // Masukkan harga 100
    cy.get('#price').type('100'); 
    
    // Masukkan diskaun 10
    cy.get('#discount').type('10'); 
    
    // Klik butang kira
    cy.get('#count').click(); 
    
    // Pastikan keputusan menunjukkan 90.00
    cy.get('#result').should('contain', '90.00'); 
  });
});
