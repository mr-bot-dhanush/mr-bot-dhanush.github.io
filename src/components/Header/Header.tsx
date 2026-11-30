import "./Header.css"

function Header() {
  return (
    <header className="header"> 
      <h1 >Dhanush </h1>
      <h2>Software Developer 
        
        <span className="skills">  

          (React, Next.js, TypeScript)
        </span>
        
        </h2>
      <p className="contact-info"> 
            <a href = "mailto:dhanushm70392@gmal.com">
              dhanushm70392@gmail.com 
            </a>
            <span className="separator"> | </span>       
          
            <a href = "tel:9941138134">
              9941138134
            </a>
            
        
      </p>
    </header>
  );
}
export default Header;