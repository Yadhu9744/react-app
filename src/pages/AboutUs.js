import React from "react";
import {Container , Row, Col, Card} from 'react-bootstrap'
;
const AboutUs = () => {
    return ( 
        <Container className="mt-5">
            <h1 className=" mb-4 text-center"> About Us </h1>
            <Row className="mb-5">
               

                <h5 className="text-center">
               Welcome to <strong>NykaaFaction</strong> – your one-stop online shopping destination. 
            Founded in 2024, we bring you quality products, fast shipping, and a delightful shopping experience.
                
                </h5>
            
                 <p className="text-center">
            Our mission is to create a hassle-free e-commerce journey with transparency, value, and satisfaction.
                 </p>
               
                 
      </Row>
      <h1 className="text-center mb-4">Why Choose Us</h1>
      <Row className="g-4">
        <Col md={4}>
          <Card className="h-100 text-center">
            <Card.Body>
              <Card.Title>🚀 Fast Delivery</Card.Title>
              <Card.Text>Get your products delivered within 48 hours across major cities.</Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="h-100 text-center">
            <Card.Body>
              <Card.Title>📦 Quality Products</Card.Title>
              <Card.Text>We partner only with trusted sellers and brands.</Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="h-100 text-center">
            <Card.Body>
              <Card.Title>💬 24/7 Support</Card.Title>
              <Card.Text>Our friendly team is always here to help via chat or call.</Card.Text>
            </Card.Body>
          </Card>
        </Col>
     
            </Row>
        </Container>
     );
}
 
export default AboutUs;