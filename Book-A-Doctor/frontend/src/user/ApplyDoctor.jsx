
import { Form, Input, Button, Row, Col, TimePicker } from "antd";
import axios from "axios";
import { message } from "antd";

const ApplyDoctor = ({ userId }) => {

  const handleSubmit = async (values) => {

    try {

      const res = await axios.post(
        "http://localhost:8001/api/doctor/apply-doctor",
        {
          ...values,
          userId,
          timings: [
            values.timings[0].format("HH:mm"),
            values.timings[1].format("HH:mm"),
          ],
        },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      if (res.data.success) {
        message.success("Application Submitted Successfully");
      } else {
        message.error(res.data.message);
      }

    } catch (error) {
      console.log(error);
      message.error("Something went wrong");
    }

  };

  return (

    <div className="container mt-4">

      <h2 className="text-center mb-4">
        Apply As Doctor
      </h2>

      <Form
        layout="vertical"
        onFinish={handleSubmit}
      >

        <h4>Personal Details</h4>

        <Row gutter={20}>

          <Col lg={12} xs={24}>

            <Form.Item
              label="Full Name"
              name="fullName"
              rules={[{ required: true }]}
            >
              <Input placeholder="Enter Full Name" />
            </Form.Item>

          </Col>

          <Col lg={12} xs={24}>

            <Form.Item
              label="Phone"
              name="phone"
              rules={[{ required: true }]}
            >
              <Input placeholder="Enter Phone Number" />
            </Form.Item>

          </Col>

          <Col lg={12} xs={24}>

            <Form.Item
              label="Email"
              name="email"
              rules={[{ required: true }]}
            >
              <Input placeholder="Enter Email" />
            </Form.Item>

          </Col>

          <Col lg={12} xs={24}>

            <Form.Item
              label="Address"
              name="address"
              rules={[{ required: true }]}
            >
              <Input placeholder="Enter Address" />
            </Form.Item>

          </Col>

        </Row>

        <hr />

        <h4>Professional Details</h4>

        <Row gutter={20}>

          <Col lg={12} xs={24}>

            <Form.Item
              label="Specialization"
              name="specialization"
              rules={[{ required: true }]}
            >
              <Input placeholder="Cardiologist" />
            </Form.Item>

          </Col>

          <Col lg={12} xs={24}>

            <Form.Item
              label="Experience (Years)"
              name="experience"
              rules={[{ required: true }]}
            >
              <Input placeholder="5" />
            </Form.Item>

          </Col>

          <Col lg={12} xs={24}>

            <Form.Item
              label="Consultation Fees"
              name="fees"
              rules={[{ required: true }]}
            >
              <Input placeholder="500" />
            </Form.Item>

          </Col>

          <Col lg={12} xs={24}>

            <Form.Item
              label="Available Timings"
              name="timings"
              rules={[{ required: true }]}
            >
              <TimePicker.RangePicker
                format="HH:mm"
              />
            </Form.Item>

          </Col>

        </Row>

        <div className="text-center mt-4">

          <Button
            type="primary"
            htmlType="submit"
          >
            Submit Application
          </Button>

        </div>

      </Form>

    </div>

  );
};

export default ApplyDoctor;