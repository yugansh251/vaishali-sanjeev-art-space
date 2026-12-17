import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import emailjs from '@emailjs/browser';
import Contact from './Contact';

vi.mock('@emailjs/browser', () => ({ default: { send: vi.fn().mockResolvedValue({ status: 200 }) } }));

afterEach(() => { cleanup(); vi.clearAllMocks(); vi.restoreAllMocks(); });

function fillForm() {
  render(<Contact />);
  fireEvent.change(screen.getByLabelText('Name'), { target: { value: 'Asha Rao' } });
  fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'asha@example.com' } });
  fireEvent.change(screen.getByLabelText('Message'), { target: { value: 'Painting enquiry' } });
}

it('Send Message opens the filled WhatsApp draft without sending email', () => {
  const open = vi.spyOn(window, 'open').mockImplementation(() => null);
  fillForm();
  fireEvent.click(screen.getByRole('button', { name: /^Send Message$/ }));
  expect(open).toHaveBeenCalledWith(
    `https://wa.me/919323469824?text=${encodeURIComponent('Name: Asha Rao\nEmail: asha@example.com\n\nPainting enquiry')}`,
    '_blank', 'noopener,noreferrer',
  );
  expect(emailjs.send).not.toHaveBeenCalled();
});

it('Send Email delivers to the configured inbox without opening WhatsApp', async () => {
  const open = vi.spyOn(window, 'open').mockImplementation(() => null);
  fillForm();
  fireEvent.click(screen.getByRole('button', { name: /^Send Email$/ }));
  await waitFor(() => expect(emailjs.send).toHaveBeenCalledWith(
    'service_2yobiqo', 'template_m5itn1t',
    { from_name: 'Asha Rao', from_email: 'asha@example.com', message: 'Painting enquiry', to_email: 'vaishaliandsanjeev@gmail.com' },
    'Nw2zTEMeSmK2VBWNL',
  ));
  expect(open).not.toHaveBeenCalled();
});