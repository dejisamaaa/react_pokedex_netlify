const Footer = () => {
    const date = new Date();
    const year = date.getFullYear();
  return (
    <footer className="footer">
        <p className="footer__p">Created & designed by Ahmad Yusuf &copy; {year}</p>
    </footer>
  )
}

export default Footer