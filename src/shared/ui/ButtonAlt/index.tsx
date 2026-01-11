import style from './buttonAlt.module.scss'
import type { ButtonAltType } from './ButtonAlt.type'

function ButtonAlt(props: ButtonAltType) {
  const { link, className, children, ...rest } = props;

  if (link) {
    const anchorProps = rest as React.AnchorHTMLAttributes<HTMLAnchorElement>;

    return (
      <a
        href={link}
        {...anchorProps}
        className={`${style.button} ${className ?? ''}`}
      >
        {children}
      </a>
    );
  }

  const buttonProps = rest as React.ButtonHTMLAttributes<HTMLButtonElement>;

  return (
    <button
      {...buttonProps}
      className={`${style.button} ${className ?? ''}`}
    >
      {children}
    </button>
  );
}

export default ButtonAlt