import React, { useState, useEffect, useRef } from "react";
import Comment from "./Komentarz";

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

export default function Comments() {
  const [rawComments, setRawComments] = useState<Array<CommentProps>>();
  const [comments, setComments] = useState<React.JSX.Element[]>();
  const hasFetched = useRef(false);

  function fetchData() {
    fetch("https://dummyjson.com/comments").then((response) => {
      response.json().then((value) => {
        setRawComments(value.comments);
      });
    });
  }

  useEffect(() => {
    if (hasFetched.current) return;
    hasFetched.current = true;
    fetchData();
  }, []);

  useEffect(() => {
    if (!rawComments) return;
    const newComments: React.JSX.Element[] = rawComments.map(
      (comment: CommentProps): React.JSX.Element => {
        return (
          <li key={comment.postId + ":" + comment.id}>
            <Comment
              id={comment.id}
              body={comment.body}
              postId={comment.postId}
              likes={comment.likes}
              user={{
                id: comment.user.id,
                username: comment.user.username,
                fullName: comment.user.fullName,
              }}
            />
          </li>
        );
      },
    );
    setComments(newComments);
  }, [rawComments]);

  return (
    <div className="bordered">
      {comments ? <ul>{comments}</ul> : <p>Ładowanie...</p>}
    </div>
  );
}
