using Application.DTOs;
using FluentValidation;

namespace Application.Validation;

public class VenueRequestValidator: AbstractValidator<VenueRequestDto>
{
    public VenueRequestValidator()
    {
        RuleFor(x => x.Name).NotEmpty();
        RuleFor(x => x.City).NotEmpty();
        RuleFor(x => x.Address).NotEmpty();
        RuleFor(x => x.Capacity).GreaterThan(0);

        RuleForEach(x => x.Zones).ChildRules(zone =>
        {
            zone.RuleFor(z => z.ZoneName).NotEmpty();
            zone.RuleFor(z => z.Capacity).GreaterThan(0);
        });
    }
}