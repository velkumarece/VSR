import React, { Component } from 'react'
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
class HeaderComponent extends Component {

    constructor(props) {
        super(props)

        this.state = {

        }
    }

    render() {
        return (
            

                <Navbar bg="danger" data-bs-theme="dark">
        <Container>
          <Navbar.Brand>Vehicle Requirement</Navbar.Brand>
          <Nav className="me-auto">
            <Nav.Link href="#features">Requirement</Nav.Link>
              <Nav.Link href="/employees">Home</Nav.Link>
            <Nav.Link href="/add-employee">Signal</Nav.Link>
            <Nav.Link href="#pricing">Platform</Nav.Link>
                 <Nav.Link href="#pricing">Variant</Nav.Link>
          </Nav>
        </Container>
      </Navbar>
           

            
        )
    }
}


export default HeaderComponent