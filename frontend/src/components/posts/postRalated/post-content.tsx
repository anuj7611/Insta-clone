type Props = {
  postImage: string;
};
const PostContent = ({ postImage }: Props) => {
  return (
    <div className="flex flex-col border">
      <img src={postImage} alt="" className="w-100 rounded" />   
    </div>
  );
};

export default PostContent;
