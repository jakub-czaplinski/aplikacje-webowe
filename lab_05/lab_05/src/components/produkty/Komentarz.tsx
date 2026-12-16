import { useState } from "react";

interface UserProps {
  id: number;
  username: string;
  fullName: string;
}

interface CommentProps {
  id: number;
  body: string;
  postId: number;
  likes: number;
  user: UserProps;
}

export default function Comment(props: CommentProps) {
  const [state, setState] = useState({ likes: props.likes, mylike: 0 });

  return (
    <div className="comment">
      <p className="comment-header">
        {props.user.username} ({props.user.fullName}, {props.user.id}) :{" "}
        {props.postId}|{props.id}
      </p>
      <p className="comment-body">{props.body}</p>
      <div className="comment-footer">
        <p>likes: {state.likes > 0 ? state.likes : 0}</p>
        <button
          onClick={() => {
            setState((prevState) => ({
              ...prevState,
              likes:
                state.mylike === 0
                  ? state.likes + 1 // no like -> liked
                  : state.mylike === 1
                    ? state.likes - 1 // like -> no like
                    : state.likes + 2, // dislike -> like
              mylike: state.mylike === 1 ? 0 : 1, // toggle like/no like
            }));
          }}
          className={state.mylike === 1 ? "clicked" : ""}
        >
          ^
        </button>
        <button
          onClick={() => {
            setState((prevState) => ({
              ...prevState,
              likes:
                state.mylike === 0
                  ? state.likes - 1 // no like -> dislike
                  : state.mylike === -1
                    ? state.likes + 1 // dislike -> no like
                    : state.likes - 2, // like -> dislike
              mylike: state.mylike === -1 ? 0 : -1, // toggle dislike/no like
            }));
          }}
          className={state.mylike === -1 ? "clicked" : ""}
        >
          v
        </button>
      </div>
    </div>
  );
}
