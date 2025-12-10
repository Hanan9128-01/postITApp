import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Container, Row, Col, Input, Button, Table } from "reactstrap";
import { saveFeedback, getFeedbacks, likeFeedback } from "../Features/FeedBackSlice";
import { FaThumbsUp } from "react-icons/fa6";
import moment from "moment";

const Feedback = () => {
  const dispatch = useDispatch();
  const { user, isLogin } = useSelector(state => state.users);
  const { feedbacks } = useSelector(state => state.feedback);

  const [comment, setComment] = useState("");

  useEffect(() => {
    if (isLogin) dispatch(getFeedbacks());
  }, [dispatch, isLogin]);

  const handlePost = () => {
    if (!isLogin || !user) return alert("You must login first!");
    if (!comment) return alert("Please enter your feedback!");

    dispatch(saveFeedback({ comment, userName: user.name, userEmail: user.email }));
    setComment("");
  };

  const handleLike = (id) => {
    if (!isLogin || !user) return alert("You must login first!");
    dispatch(likeFeedback({ feedbackId: id, userId: user._id }));
  };

  return (
    <Container className="mt-3">
      <Row className="mb-3">
        <Col>
          <h4>Share Your Feedback</h4>
          {!isLogin && <p className="text-danger fw-bold">⚠️ You must login to post feedback</p>}
          <Input
            type="textarea"
            placeholder="Write your feedback..."
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            disabled={!isLogin}
            style={{ height: "80px" }}
          />
          <Button className="mt-2" color="primary" onClick={handlePost} disabled={!isLogin}>
            Post Feedback
          </Button>
        </Col>
      </Row>

      <Row>
        <Col>
          <h4>Feedback List</h4>
          <Table bordered striped responsive size="sm">
            <thead className="table-primary">
              <tr>
                <th>User</th>
                <th>Comment</th>
                <th>Time</th>
                <th>Likes</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {feedbacks.length === 0 ? (
                <tr>
                  <td colSpan="5" className="text-center text-muted">No feedback available</td>
                </tr>
              ) : feedbacks.map(f => (
                <tr key={f._id}>
                  <td>{f.userName}</td>
                  <td>{f.comment}</td>
                  <td>{f.createdAt ? moment(f.createdAt).fromNow() : "-"}</td>
                  <td>{f.likes?.count || 0}</td>
                  <td>
                    <Button color="link" onClick={() => handleLike(f._id)} disabled={!isLogin}>
                      <FaThumbsUp />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Col>
      </Row>
    </Container>
  );
};

export default Feedback;
