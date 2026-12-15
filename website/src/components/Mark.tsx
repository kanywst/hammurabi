/** The stele mark (assets/mark.svg), drawn in the current text colour so it
 *  follows light and dark. Sized in em, so it scales with the text beside it.
 *  The viewBox is cropped to the drawing, so 1em of height is the stele itself. */
export default function Mark({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="10 7 44 56.5"
      aria-hidden="true"
      focusable="false"
      className={`inline-block h-[1em] w-auto shrink-0 ${className}`}
    >
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinejoin="round"
        d="M17 57.5V24a15 15 0 0 1 30 0v33.5"
      />
      <path fill="currentColor" d="M12 57.5h40v4H12Z" />
      <path
        fill="currentColor"
        stroke="currentColor"
        strokeWidth="29.1"
        strokeLinejoin="round"
        transform="translate(17.346 46.720) scale(0.03088 -0.03088)"
        d="M608 241Q608 235 617 227Q648 204 666.0 171.5Q684 139 684 98Q684 44 656.5 1.0Q629 -42 583.5 -66.0Q538 -90 486 -90Q435 -90 384.0 -72.0Q333 -54 299.0 -16.0Q265 22 265 77Q265 108 280.5 126.5Q296 145 319 145Q341 145 356.0 129.5Q371 114 371 88Q371 68 359 46Q354 38 351.0 29.5Q348 21 348 12Q348 -18 384.5 -36.0Q421 -54 471 -54Q530 -54 564.5 -19.0Q599 16 599 68Q599 98 583.0 119.5Q567 141 536 157L477 184Q395 217 352 244Q273 295 273 375Q273 410 288.5 446.0Q304 482 340 511Q359 526 358 527Q356 529 355 529Q319 556 296.5 590.0Q274 624 274 670Q274 713 295.5 754.0Q317 795 361.5 822.0Q406 849 472 849Q527 849 574.0 830.0Q621 811 649.0 775.5Q677 740 677 694Q677 668 663.0 650.5Q649 633 624 633Q603 633 588.5 647.0Q574 661 574 686Q574 703 584 717Q588 723 590.5 729.0Q593 735 593 744Q593 774 562.0 794.0Q531 814 484 814Q423 814 391.5 780.5Q360 747 360 701Q360 670 377.0 647.5Q394 625 431 606Q453 594 503 572Q574 540 601 524Q639 501 661.0 469.0Q683 437 683 391Q683 349 665.5 314.0Q648 279 617 254Q608 248 608 241ZM422 320 462 303Q509 284 546 266Q553 263 559 263Q568 263 575 271Q590 289 597.5 310.5Q605 332 605 351Q605 382 588.5 403.5Q572 425 540 440L488 462Q452 477 407 498Q401 501 395 501Q384 501 375 491Q360 474 353.0 453.0Q346 432 346 412Q346 382 364.5 360.5Q383 339 422 320Z"
      />
    </svg>
  );
}
