import style from './buttonMain.module.scss'
import type { ButtonMainType } from './ButtonMain.type'

function ButtonMain(props: ButtonMainType) {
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

export default ButtonMain