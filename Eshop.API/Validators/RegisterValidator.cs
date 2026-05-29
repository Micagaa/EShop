using FluentValidation;
using EShop.API.DTOs;

namespace EShop.API.Validators;

public class RegisterValidator : AbstractValidator<RegisterDto>
{
    public RegisterValidator()
    {
        RuleFor(x => x.FullName)
            .NotEmpty().WithMessage("Ime i prezime je obavezno")
            .MinimumLength(2).WithMessage("Ime mora imati minimum 2 karaktera");

        RuleFor(x => x.Email)
            .NotEmpty().WithMessage("Email je obavezan")
            .EmailAddress().WithMessage("Email nije u ispravnom formatu");

        RuleFor(x => x.Password)
            .NotEmpty().WithMessage("Lozinka je obavezna")
            .MinimumLength(6).WithMessage("Lozinka mora imati minimum 6 karaktera")
            .Matches("[A-Z]").WithMessage("Lozinka mora sadržati bar jedno veliko slovo")
            .Matches("[0-9]").WithMessage("Lozinka mora sadržati bar jedan broj");
    }
}